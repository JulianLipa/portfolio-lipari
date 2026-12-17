import RollText from "../../atoms/RollText";
import { CameraIcon, ImageIcon, LinkIcon, WaveIcon } from "../../atoms/ChatIcons";
import { replyIcon } from "./styles";

// "Record / images / selfie / link" chips. `long` is the project question.
export default function AttachActions({ voice, chat, long, onRecord, onImages, onSelfie, onLink }) {
  return (
    <>
      <button type="button" onClick={voice.recording ? () => voice.stop() : onRecord} data-tip={voice.recording ? "stop" : long ? "record" : "dictate"} className={replyIcon}>
        <WaveIcon />
        <RollText text={voice.recording ? chat.stopAudio : long ? chat.sendAudio : chat.dictate} />
      </button>
      <button type="button" onClick={onImages} data-tip="images" className={replyIcon}>
        <ImageIcon />
        <RollText text={chat.addImages} />
      </button>
      <button type="button" onClick={onSelfie} data-tip="selfie" className={replyIcon}>
        <CameraIcon />
        <RollText text={chat.selfie} />
      </button>
      <button type="button" onClick={onLink} data-tip="link" className={replyIcon}>
        <LinkIcon />
        <RollText text={chat.addLink} />
      </button>
    </>
  );
}
