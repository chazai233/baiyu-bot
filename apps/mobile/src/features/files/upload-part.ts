import type { DiskFile } from "@agenteschat/client";
import { File, FileMode } from "expo-file-system";
import { readRange } from "./read-range";

/** A file on the phone (a picked photo, video or document, one shared from another app) on its way up. */
export interface LocalFile {
  uri: string;
  name: string;
  type: string;
}

/**
 * A local file on its way up. Sent whole in a form, it is React Native's `{ uri, name, type }` part: the app's global
 * `fetch` is Expo's (expo/fetch), whose FormData refuses that part ("Unsupported FormDataPart implementation") and
 * would percent-encode a name like 施工日志.pdf, so the API client's `uploadAwareFetch` (`lib/upload-fetch.ts`) sends
 * any form with such a part through React Native's own XMLHttpRequest, which streams the file from its uri and keeps
 * its name. A large file goes in parts (ADR 0328): `read` brings the one on its way, so it is never whole in memory.
 */
export function uploadPart(file: LocalFile): globalThis.File {
  const source = new File(file.uri);
  const part: LocalFile & Pick<DiskFile, "size" | "key"> = {
    uri: file.uri,
    name: file.name,
    type: file.type,
    size: source.size,
    key: file.uri,
  };
  // Not enumerable: React Native's FormData copies a part's own fields to the native side, which takes no function.
  Object.defineProperty(part, "read", {
    value: ((start, end) => readRange(() => source.open(FileMode.ReadOnly), start, end)) satisfies DiskFile["read"],
  });
  // As a `File` is read (Expo's fetch takes a part so), for whatever doesn't go the XMLHttpRequest way.
  Object.defineProperty(part, "bytes", { value: () => source.bytes() });
  return part as unknown as globalThis.File;
}
