import { Redis } from "@upstash/redis";

const redis = Redis.fromEnv();

export async function saveReport(id: string, content: string) {
  await redis.set(`report:${id}`, content);
}

export async function getReport(id: string): Promise<string | null> {
  return redis.get<string>(`report:${id}`);
}
