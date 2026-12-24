import {historyFile} from "./hub"
const pending = new Map<string, Promise<unknown>>();

export function loadJson<T>(url: string): Promise<T> {
  const current = pending.get(url);
  if (current) return current as Promise<T>;
  const task = readJson<T>(url).finally(() => pending.delete(url));
  pending.set(url, task);
  return task;
}

async function readJson<T>(url: string): Promise<T> {
  if (url.includes("data/")) return await historyFile(url) as T;
  const response = await fetch(url, { cache: "no-cache" });
  if (!response.ok) {
    throw new Error(`读取失败 ${response.status}`);
  }
  const text = await response.text();
  if (text.trim().startsWith("<")) {
    throw new Error("返回了网页而不是数据");
  }
  return JSON.parse(text) as T;
}
