// Time-aware extra lines for the hero zone of the cursor tag (message sets in
// translations `cursor.time`). Uses the visitor's local clock.
export function timeSlot(date = new Date()) {
  const h = date.getHours();
  if (date.getDay() === 5 && h >= 9 && h < 20) return "friday";
  if (h < 6) return "night";
  if (h < 12) return "morning";
  if (h < 19) return "afternoon";
  return "evening";
}

// Mates "drunk today": a plausible base for the hour, kept per day.
export function baseMates(date = new Date()) {
  const h = date.getHours() + date.getMinutes() / 60;
  return Math.max(0, Math.min(9, Math.floor((h - 7) * 0.7)));
}
