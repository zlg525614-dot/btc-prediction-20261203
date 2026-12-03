import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 280;

const ENTRY_TEXT: string =
  "2026-12-06 BTC close: $55,470. Dec 3's $58,935 to $52,000 flush liquidated $1.82B ($58-74B vol) on non-fundamental NSA/tech post-quantum panic. Aug 2024 $52k held twice (rebound $52.8k-$53.9k), driving a 50% retrace capped by -35% 1m trend. ±$1,100 room; wrong on a <$52k close.";

function validateEntry(text: string): Buffer {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("Entry text must not be empty or whitespace-only.");
  }

  const charCount = [...text].length;
  if (charCount < 1 || charCount > MAX_CHARS) {
    throw new Error(
      `Entry text length (${charCount} characters) must be between 1 and ${MAX_CHARS}.`,
    );
  }

  if (text.length > MAX_CHARS) {
    throw new Error(
      `Entry text UTF-16 length (${text.length}) exceeds ${MAX_CHARS}.`,
    );
  }

  const bytes = Buffer.from(text, "utf8");
  const decoded = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  if (decoded !== text) {
    throw new Error("Entry text failed UTF-8 round-trip validation.");
  }

  return bytes;
}

function main(): void {
  const payload = validateEntry(ENTRY_TEXT);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, payload, { mode: 0o644 });
  chmodSync(OUTPUT_PATH, 0o644);
}

main();
