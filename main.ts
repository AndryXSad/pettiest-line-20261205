/**
 * The Pettiest Line a Program Ever Delivered.
 *
 * Writes a single short line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
 *
 * Design: the line is a small betrayal by a program that was supposed to
 * protect the user. The first half sets up a security feature doing its
 * job ("logged me out 'for my security'"); the second half turns it
 * against the user -- the rescue code goes to a phone number abandoned
 * in 2019, so the protection itself is what locks the user out. One
 * concrete detail ("in 2019") makes the pettiness visible, and the joke
 * lands on that final clause. Nothing in the line pads it.
 *
 * Candidates considered (all written from the judge's brief, none copied
 * from the brief's own examples -- no sliding button, no reopened tab,
 * no 99% progress bar):
 *  1. WINNER (103 chars): "The app logged me out 'for my security',
 *     then texted my reset code to a phone number I changed in 2019."
 *     Strongest betrayal arc; concrete year; surprise twist at the end.
 *  2. (109) Password manager fills the new password into the confirm
 *     box, then says the two passwords don't match. Strong, but the
 *     password-manager trope is more familiar.
 *  3. (86) App asked for a rating; one star tapped; it thanked me for
 *     my five-star review. Tight and funny, but the setup is a common
 *     complaint.
 *  4. (65) Calendar reminded me about the meeting it had already
 *     deleted. Tight, but the punch is thin.
 *  5. (66) Alarm snoozed itself, then woke me up to tell me I'd
 *     overslept. Cute, but the betrayal is mild.
 *  6. (73) Spellchecker underlined my own name and suggested
 *     'Anonymous'. Funny image, but more absurd than petty.
 *  7. (97) Unsubscribe link led to a login page; the reset email went
 *     to spam. Relatable, but two grievances dilute the punch.
 *  8. (82) Captcha made me prove I'm human, then locked my account
 *     for clicking too fast. Good, but captcha jokes are well-worn.
 *  9. (94) Music app shuffled my focus playlist and played the one
 *     song I'd skipped two hundred times. Concrete, but the pettiness
 *     is soft.
 * 10. (61) Printer printed a blank page, then blamed me for low ink.
 *     Short and petty, but printer jokes are the most told of all.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The app logged me out 'for my security', then texted my reset code to a phone number I changed in 2019.";

function main(): void {
  // Self-check against the sealed gate: 1-140 chars, not only whitespace,
  // exactly one line.
  if (!(LINE.length >= 1 && LINE.length <= 140 && LINE.trim().length > 0)) {
    throw new Error("entry fails the gate: length must be 1-140 chars");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry fails the gate: must be a single line");
  }
  if (LINE !== LINE.trim()) {
    throw new Error("entry fails the gate: no leading or trailing whitespace");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
