import { expect, it } from "vitest";
import { sourceLicense } from "./license";
it("shows the uploader's license only for items that declare one", () => {
  expect(sourceLicense({ source_item: "ZineArchive" })?.name).toBe("CC BY-NC-ND 4.0");
  expect(sourceLicense({ source_item: "a_info_1" })).toBeUndefined();
});
