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

// The stored introduction ends with "unknown rights and no asserted reuse
// license", which predates the license labels. It sits in a checksummed export,
// so the corrected text lives here and the record stays as it was.
const INTRODUCTIONS: Record<string, string> = {
  "anarchist-zines":
    "Zines on mutual aid, abolition, ecology, work, and anarchist thought. Original files and source history are preserved, and verified documents can be read and downloaded here. Internet Archive lists the collection under CC BY-NC-ND 4.0, a license its uploader chose; we haven’t confirmed it with the authors.",
};

export function collectionIntroduction(
  collection: { id: string; introduction: string } | undefined,
) {
  return collection && Object.hasOwn(INTRODUCTIONS, collection.id)
    ? INTRODUCTIONS[collection.id]
    : collection?.introduction;
}
