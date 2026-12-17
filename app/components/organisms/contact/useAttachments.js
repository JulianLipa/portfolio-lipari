import { useEffect, useRef, useState } from "react";
import { MAX_ATTACHMENT_CHARS, MAX_FILES, MAX_LINKS, normalizeLink } from "../../../lib/contact";
import { newId } from "./utils";

const roomFor = (list, content) =>
  list.length < MAX_FILES &&
  list.reduce((n, f) => n + f.content.length, content.length) <= MAX_ATTACHMENT_CHARS;

// Files (images, voice notes) and links that go with the brief. `filesRef` is
// the up-to-date list for async code.
export function useAttachments(chat, setNotice) {
  const [files, setFiles] = useState([]); // { id, name, type, content, url }
  const [links, setLinks] = useState([]);
  const filesRef = useRef([]);

  useEffect(
    () => () => filesRef.current.forEach((f) => URL.revokeObjectURL(f.url)),
    [],
  );

  const commit = (list) => {
    filesRef.current = list;
    setFiles(list);
  };

  return {
    files,
    links,
    filesRef,
    hasAudio: () => filesRef.current.some((f) => f.type.startsWith("audio/")),
    addFile(file, blob) {
      if (!roomFor(filesRef.current, file.content)) {
        setNotice(chat.tooBig(MAX_FILES));
        return false;
      }
      const item = { ...file, blob, id: newId(), url: URL.createObjectURL(blob) };
      commit([...filesRef.current, item]);
      return item;
    },
    removeFile(id) {
      const gone = filesRef.current.find((f) => f.id === id);
      if (gone) URL.revokeObjectURL(gone.url);
      commit(filesRef.current.filter((f) => f.id !== id));
    },
    // Returns whether the link was accepted.
    addLink(raw) {
      const url = normalizeLink(raw);
      if (!url) return void setNotice(chat.badLink);
      if (links.length >= MAX_LINKS) return void setNotice(chat.maxLinks(MAX_LINKS));
      setNotice("");
      if (!links.includes(url)) setLinks([...links, url]);
      return true;
    },
    removeLink: (link) => setLinks((list) => list.filter((x) => x !== link)),
  };
}
