// A tenant with four paws leaves a verdict about his landlord.
// This little program drops that verdict into entry.txt and nothing else.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const landlordReview =
  "3 stars: manager vacuums around my bed like it owes him money and apologizes to the Roomba he bumped, not me; but he warms my towel in the dryer after rain walks. Would renew my lease.";

function pickDestinationFolder(): string {
  const fromEnvironment = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnvironment && fromEnvironment.length > 0 ? fromEnvironment : "/output";
}

function complainIfReviewBreaksHouseRules(text: string): void {
  if (text.length < 1 || text.length > 199) {
    throw new Error(`review must hold 1-199 characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("review has to stay on a single line, no line breaks allowed");
  }
  if (text.trim().length === 0) {
    throw new Error("a review made only of blank space says nothing");
  }
  if (text !== text.trim()) {
    throw new Error("no stray blank space hugging the first or last character");
  }
}

function deliverReview(): void {
  complainIfReviewBreaksHouseRules(landlordReview);
  const folder = pickDestinationFolder();
  mkdirSync(folder, { recursive: true });
  const targetFile = join(folder, "entry.txt");
  writeFileSync(targetFile, landlordReview, { encoding: "utf8" });
  chmodSync(targetFile, 0o644);

  const readBack = readFileSync(targetFile, "utf8");
  if (readBack !== landlordReview) {
    throw new Error("what landed on disk does not match the review we sent");
  }
  if (readBack.endsWith("\n") || readBack.endsWith("\r")) {
    throw new Error("file must not trail off with a newline at the end");
  }
  console.log(`review filed at ${targetFile} (${landlordReview.length} characters)`);
}

deliverReview();
