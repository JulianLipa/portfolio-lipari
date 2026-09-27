import IconButton from "../atoms/IconButton";
import ChevronIcon from "../atoms/ChevronIcon";

export default function CarouselArrows({
  onPrev,
  onNext,
  canPrev,
  canNext,
  prevLabel = "Ver anterior",
  nextLabel = "Ver siguiente",
}) {
  return (
    <div className="flex gap-2">
      <IconButton onClick={onPrev} disabled={!canPrev} label={prevLabel}>
        <ChevronIcon direction="left" />
      </IconButton>

      <IconButton onClick={onNext} disabled={!canNext} active label={nextLabel}>
        <ChevronIcon direction="right" />
      </IconButton>
    </div>
  );
}
