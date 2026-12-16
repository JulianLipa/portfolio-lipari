// Browser-side preparation of what the contact chat attaches.
const toBase64 = (blob) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1]);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });

const MAX_SIDE = 1600;

// Photos are resized and re-encoded so several fit in one request.
export async function prepareImage(file) {
  if (file.type === "image/gif")
    return { name: file.name, type: file.type, content: await toBase64(file) };
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#fff"; // JPEG has no transparency
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const blob = await new Promise((r) => canvas.toBlob(r, "image/jpeg", 0.82));
  return {
    name: `${file.name.replace(/\.[^.]+$/, "")}.jpg`,
    type: "image/jpeg",
    content: await toBase64(blob),
  };
}

export async function prepareAudio(blob) {
  const type = blob.type.split(";")[0] || "audio/webm";
  const ext = { "audio/mp4": "m4a", "audio/ogg": "ogg" }[type] ?? "webm";
  return { name: `audio.${ext}`, type, content: await toBase64(blob) };
}
