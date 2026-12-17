import { expect, it } from "vitest";
import { collectionIntroduction, sourceLicense } from "./license";
it("shows the uploader's license only for items that declare one", () => {
  expect(sourceLicense({ source_item: "ZineArchive" })?.name).toBe("CC BY-NC-ND 4.0");
  expect(sourceLicense({ source_item: "a_info_1" })).toBeUndefined();
});
it("replaces only the outdated Anarchist introduction", () => {
  const stored = "Stored text with unknown rights.";
  expect(collectionIntroduction({ id: "anarchist-zines", introduction: stored })).toContain("CC BY-NC-ND 4.0");
  expect(collectionIntroduction({ id: "other", introduction: stored })).toBe(stored);
  expect(collectionIntroduction(undefined)).toBeUndefined();
});
