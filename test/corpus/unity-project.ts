import { readdir } from "node:fs/promises";
import path from "node:path";

export async function resolveUnityCorpus(input: string | undefined): Promise<string> {
  if (!input?.trim()) {
    throw new Error("请用 FAIRYGUI_UNITY_PROJECT 指定 FairyGUI-unity 的 UIProject 目录。");
  }
  const directory = path.resolve(input);
  const entries = await readdir(directory, { withFileTypes: true });
  const projects = entries.filter(entry => entry.name.toLowerCase().endsWith(".fairy"));
  if (projects.length !== 1 || !projects[0]?.isFile() || projects[0].name !== "FairyGUI-Unity-Examples.fairy") {
    throw new Error("FAIRYGUI_UNITY_PROJECT 应指向仅含 FairyGUI-Unity-Examples.fairy 的示例工程目录。");
  }
  return directory;
}
