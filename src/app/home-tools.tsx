import Image from "next/image";
import styles from "./home.module.css";

export const projectTools = ["Figma", "ChatGPT", "Claude"] as const;
type Tool = (typeof projectTools)[number] | "Canva";
const icons: Record<Tool, string> = { Figma: "figma", ChatGPT: "openai", Claude: "claude", Canva: "canva" };

export default function ToolIcons({ tools }: { tools: readonly Tool[] }) {
  return (
    <ul className={styles.tools} aria-label="Design tools">
      {tools.map(tool => (
        <li key={tool} tabIndex={0}>
          <Image src={`/media/tools/${icons[tool]}.svg`} alt={tool} width={17} height={17} unoptimized />
          <span aria-hidden="true">{tool}</span>
        </li>
      ))}
    </ul>
  );
}
