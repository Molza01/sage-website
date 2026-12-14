import { z } from "zod";

export const idempotencyKeySchema = z.uuid();

export function looksLikeSpam(message: string) {
  return (message.match(/(?:https?:\/\/|www\.)/giu)?.length ?? 0) > 3;
}
