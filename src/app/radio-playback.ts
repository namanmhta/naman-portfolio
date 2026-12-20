import { getInterfaceAudioContext } from "./interface-sound";

import { publishRadioSignal } from "./radio-signal";

const playlist = ["tool-sober", "tool-parabola", "pantera-forever-tonight", "pantera-10s-dimebag-solo"];
const volume = .3;
const startFade = 300;
const pauseFade = 250;
const trackFade = 400;

type PlaybackState = { requested: boolean; audible: boolean; error: boolean };

export function connectRadio(media: HTMLAudioElement, update: (state: PlaybackState) => void) {
  let selected = 0;
  let loaded = -1;
  let requested = false;
  let audible = false;
  let error = false;
  let generation = 0;
  let timer = 0;
  let pending: "pause" | "track" | undefined;
  let fadeIn = startFade;
  let graph: { context: AudioContext; source: MediaElementAudioSourceNode; gain: GainNode; analyser: AnalyserNode } | undefined;
  let envelope = { from: 0, to: 0, start: 0, end: 0 };
  let ending: typeof envelope | undefined;

  function publish() {
    update({ requested, audible, error });
    publishRadioSignal(audible ? graph?.analyser ?? null : null);
  }

  function fade(to: number, milliseconds: number) {
    if (!graph) return;
    const now = graph.context.currentTime;
    const { from, to: target, start, end } = ending && now >= ending.start ? ending : envelope;
    ending = undefined;
    const fraction = end > now && end > start ? Math.max(0, (now - start) / (end - start)) : 1;
    const current = from + (target - from) * fraction;
    const gain = graph.gain.gain;
    gain.cancelScheduledValues(now);
    gain.setValueAtTime(milliseconds ? current : to, now);
    const until = now + milliseconds / 1000;
    if (milliseconds) gain.linearRampToValueAtTime(to, until);
    envelope = { from: milliseconds ? current : to, to, start: now, end: until };
  }

  function cancel() {
    generation++;
    window.clearTimeout(timer);
    pending = undefined;
  }

  function fail() {
    cancel();
    requested = audible = false;
    error = true;
    fade(0, 0);
    media.pause();
    media.removeAttribute("src");
    media.load();
    loaded = -1;
    publish();
  }

  function scheduleEndFade() {
    if (!graph || !requested || pending || media.paused || !Number.isFinite(media.duration)) return;
    const now = graph.context.currentTime;
    // Schedule against the audio clock so a throttled tab doesn't miss the fade.
    if (ending) fade(volume, startFade);
    const end = now + Math.max(0, media.duration - media.currentTime);
    const start = Math.max(now, end - trackFade / 1000);
    if (envelope.end > start) {
      // A seek near the end can overlap the initial fade. Leave time for the closing ramp.
      fade(volume, Math.max(0, (start - now) * 1000));
    }
    const gain = graph.gain.gain;
    gain.setValueAtTime(volume, start);
    gain.linearRampToValueAtTime(0, end);
    ending = { from: volume, to: 0, start, end };
  }

  function onPlaying() {
    if (!requested || pending) return;
    audible = true;
    publish();
    fade(volume, fadeIn);
    scheduleEndFade();
  }

  function start(milliseconds: number) {
    fadeIn = milliseconds;
    if (loaded !== selected || media.ended) {
      fade(0, 0);
      audible = false;
      if (loaded !== selected) {
        loaded = selected;
        media.src = `/audio/radio/${playlist[loaded]}.mp3`;
      } else {
        media.currentTime = 0;
      }
    } else if (!media.paused && media.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) {
      onPlaying();
      return;
    }
    publish();
    const armed = generation;
    void media.play().catch(() => {
      if (armed === generation && requested) fail();
    });
  }

  function finishPause() {
    fade(0, 0);
    media.pause();
    audible = false;
    publish();
  }

  function finishTrack() {
    finishPause();
    if (requested) start(trackFade);
  }

  function transition(kind: "pause" | "track", duration: number, finish: () => void) {
    pending = kind;
    const remaining = Number.isFinite(media.duration) ? (media.duration - media.currentTime) * 1000 : duration;
    const length = Math.max(0, Math.min(duration, remaining));
    fade(0, length);
    timer = window.setTimeout(() => {
      pending = undefined;
      finish();
    }, length);
  }

  function toggle() {
    cancel();
    error = false;
    requested = !requested;
    publish();
    if (!requested) {
      if (audible && !media.paused) transition("pause", pauseFade, finishPause);
      else finishPause();
      return;
    }

    try {
      if (!graph) {
        const context = getInterfaceAudioContext();
        const source = context.createMediaElementSource(media);
        const gain = context.createGain();
        gain.gain.value = 0;
        source.connect(gain).connect(context.destination);
        const analyser = context.createAnalyser();
        analyser.fftSize = 1024;
        analyser.smoothingTimeConstant = .68;
        // Tap post-fade music gain. Keep the audible path and effects graph intact.
        gain.connect(analyser);
        graph = { context, source, gain, analyser };
      }
      const armed = generation;
      if (graph.context.state !== "running") void graph.context.resume().catch(() => {
        if (armed === generation && requested) fail();
      });
      start(startFade);
    } catch {
      fail();
    }
  }

  function skip(direction: number) {
    const wasSwitching = pending === "track";
    selected = (selected + direction + playlist.length) % playlist.length;
    error = false;
    if (wasSwitching) return; // The existing fade will start the latest selection.
    cancel();
    if (!requested) {
      finishPause();
      loaded = -1;
    } else if (audible && !media.paused) {
      transition("track", trackFade, finishTrack);
    } else {
      start(trackFade);
    }
  }

  function ended() {
    const switching = pending === "track";
    cancel();
    audible = false;
    if (requested) {
      if (!switching) selected = (selected + 1) % playlist.length;
      start(trackFade);
    } else {
      finishPause();
    }
  }

  function waiting() {
    if (media.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) return;
    fade(0, 0);
    audible = false;
    publish();
  }

  function paused() {
    if (!media.paused || !audible) return;
    audible = false;
    publish();
  }

  function failed() {
    if (media.error) fail();
  }

  const events = new AbortController();
  const options = { signal: events.signal };
  media.addEventListener("playing", onPlaying, options);
  media.addEventListener("waiting", waiting, options);
  media.addEventListener("pause", paused, options);
  media.addEventListener("ended", ended, options);
  media.addEventListener("seeked", scheduleEndFade, options);
  media.addEventListener("error", failed, options);

  return { toggle, skip, dispose() {
    cancel();
    events.abort();
    media.pause();
    media.removeAttribute("src");
    media.load();
    publishRadioSignal(null);
    graph?.source.disconnect();
    graph?.gain.disconnect();
  } };
}
