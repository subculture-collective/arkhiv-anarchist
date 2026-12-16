// The license Internet Archive lists for a whole source item. The uploader chose
// it, so it is shown as their statement and not as a license from this archive.
export const SOURCE_LICENSES: Record<string, { name: string; url: string }> = {
  ZineArchive: {
    name: "CC BY-NC-ND 4.0",
    url: "https://creativecommons.org/licenses/by-nc-nd/4.0/",
  },
};

export function sourceLicense(doc: { source_item: string }) {
  return Object.hasOwn(SOURCE_LICENSES, doc.source_item)
    ? SOURCE_LICENSES[doc.source_item]
    : undefined;
}
