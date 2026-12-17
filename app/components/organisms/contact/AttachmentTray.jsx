import { LinkIcon } from "../../atoms/ChatIcons";
import VoiceMessage from "../../molecules/VoiceMessage";

// Recorded audio and pasted links waiting to be sent.
export default function AttachmentTray({ chat, files, links, showAudio, onRemoveFile, onRemoveLink }) {
  return (
          <ul className="flex list-none flex-wrap gap-2" aria-label={chat.attachLabel}>
            {showAudio && files.filter((f) => f.type.startsWith("audio/")).map((f) => (
              <li key={f.id} className="w-full">
                <VoiceMessage file={f} onRemove={() => onRemoveFile(f.id)} />
              </li>
            ))}
            {links.map((l) => (
              <li key={l} className="txt flex items-center gap-2 rounded-full bg-(--surface-muted) px-3 py-1 text-xs">
                <LinkIcon className="h-3 w-3" />
                <span className="max-w-48 truncate">{l}</span>
                <button type="button" onClick={() => onRemoveLink(l)} aria-label={chat.remove(l)} className="cursor-pointer rounded-full px-1 text-base focus-ring">×</button>
              </li>
            ))}
          </ul>
  );
}
