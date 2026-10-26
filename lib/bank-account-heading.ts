/** Matches the first-week article's banking section, where the general advice warning belongs. */
export function isOpenBankAccountHeading(text: string): boolean {
  return text.replace(/\s+/g, " ").trim().toLowerCase() === "2. open a bank account";
}
