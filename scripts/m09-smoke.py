"""Run against a local production build with Python Playwright and Chromium."""
import argparse
import re

from playwright.sync_api import expect, sync_playwright


def check(browser, base, artifacts):
    context = browser.new_context(
        viewport={"width": 1440, "height": 900},
        permissions=["clipboard-read", "clipboard-write"],
        reduced_motion="reduce",
    )
    page = context.new_page()
    page.set_default_timeout(8000)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(base)
    page.keyboard.press("Tab")
    expect(page.get_by_role("link", name="Skip to content")).to_be_focused()
    page.keyboard.press("Enter")
    expect(page.locator("#main-content")).to_be_focused()

    for slug in ("homepro", "leep-ring", "cleaning-group"):
        case = page.locator(f'main a[href="/work/{slug}"]')
        case.press("Enter")
        page.wait_for_url(f"**/work/{slug}")
        expect(page.get_by_role("heading", level=1)).to_be_visible()
        image = page.get_by_role("button", name=re.compile(r"View full (image|website):")).first
        image.scroll_into_view_if_needed()
        image.press("Enter")
        dialog = page.get_by_role("dialog")
        expect(dialog).to_be_visible()
        expect(dialog.get_by_role("button", name=re.compile("Close"))).to_be_focused()
        page.keyboard.press("h")
        assert page.url.endswith(f"/work/{slug}")
        page.keyboard.press("Escape")
        expect(image).to_be_focused()
        page.go_back()
        page.wait_for_url(re.compile(re.escape(base) + r"/(?:#main-content)?$"))
        page.go_forward()
        page.wait_for_url(f"**/work/{slug}")
        page.keyboard.press("h")
        page.wait_for_url(base + "/")

    nav = page.get_by_role("navigation", name="Primary")
    page.keyboard.press("s")
    nav.get_by_role("button", name="Email", exact=True).press("Enter")
    expect(nav.get_by_role("status")).to_have_text("Email copied")
    assert page.evaluate("navigator.clipboard.readText()") == "mehtanaman21@gmail.com"
    page.keyboard.press("Escape")
    expect(nav.get_by_role("button", name="Socials")).to_be_focused()
    page.keyboard.press("m")
    toggle = nav.get_by_role("switch", name="Sound effects")
    toggle.press("Enter")
    expect(toggle).to_have_attribute("aria-checked", "false")
    page.reload()
    page.keyboard.press("m")
    expect(toggle).to_have_attribute("aria-checked", "false")
    page.keyboard.press("Escape")

    resume = nav.get_by_role("link", name="Résumé")
    with page.expect_popup() as opened:
        resume.press("Enter")
    opened.value.wait_for_url("**/resume/naman-mehta-product-designer.pdf")
    opened.value.close()
    pdf = page.request.get(base + "/resume/naman-mehta-product-designer.pdf")
    assert pdf.ok and pdf.body().startswith(b"%PDF")

    hello = page.get_by_role("button", name="Say hello")
    hello.press("Enter")
    form = page.get_by_role("form", name="Contact form")
    email = form.get_by_role("textbox", name="Your email")
    expect(email).to_be_focused()
    email.fill("qa@example.test")
    message = form.get_by_role("textbox", name="Your message")
    message.fill("This is a local portfolio QA draft.")
    submit = form.get_by_role("button", name="Send message")
    submit.focus()
    page.keyboard.press("h")
    expect(submit).to_be_focused()
    assert page.url == base + "/"
    page.route("**/api/contact", lambda request: request.fulfill(
        status=503, json={"message": "Message delivery is currently unavailable. Your draft is still here."},
    ))
    submit.press("Enter")
    expect(page.get_by_role("status").filter(has_text="Message delivery")).to_be_visible()
    expect(message).to_have_value("This is a local portfolio QA draft.")
    if artifacts:
        page.locator("#contact").screenshot(path=f"{artifacts}/contact-failure.png")
    page.keyboard.press("Escape")
    expect(hello).to_be_focused()

    response = page.goto(base + "/missing-page")
    assert response.status == 404
    expect(page.get_by_role("main")).to_have_attribute("id", "main-content")
    expect(page.get_by_role("link", name="Return home")).to_be_visible()
    assert page.request.get(base + "/favicon.ico").ok
    sitemap = page.request.get(base + "/sitemap.xml")
    assert sitemap.ok and "<loc>https://namanmehta.me/</loc>" in sitemap.text()
    assert "/work/" not in sitemap.text()
    assert not errors, errors
    context.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("base_url")
    parser.add_argument("--chromium", default="/usr/bin/chromium")
    parser.add_argument("--artifacts")
    args = parser.parse_args()
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=args.chromium, args=["--no-sandbox"])
        check(browser, args.base_url.rstrip("/"), args.artifacts)
        browser.close()
    print("M09 smoke checks passed.")
