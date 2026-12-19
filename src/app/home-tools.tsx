import Image from "next/image";
import styles from "./home.module.css";

export const projectTools = ["Figma", "ChatGPT", "Claude"] as const;
export type Tool = (typeof projectTools)[number] | "Canva" | "Jitter";
const icons: Record<Tool, string | null> = { Figma: "figma", ChatGPT: "openai", Claude: "claude", Canva: "canva", Jitter: null };

export default function ToolIcons({ tools }: { tools: readonly Tool[] }) {
  return (
    <ul className={styles.tools} aria-label="Design tools">
      {tools.map(tool => {
        const icon = icons[tool];
        return icon ? (
          <li key={tool} tabIndex={0} data-tooltip={tool}>
            <Image src={`/media/tools/${icon}.svg`} alt={tool} width={17} height={17} unoptimized />
          </li>
        ) : <li className={styles.toolName} key={tool}>{tool}</li>;
      })}
    </ul>
  );
}
