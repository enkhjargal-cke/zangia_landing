"use client";
import { useCountUp } from "../../lib/hook/IntersectionObserver";
import { Slider } from "../ui/slider";
export default function CountSlider({
  target,
  title,
}: {
  target: number;
  title: string;
}) {
  const { ref, count } = useCountUp({ target });

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between">
        <div className="font-bold">{title}</div>
        <div className="font-bold">{count}%</div>
      </div>
      <Slider value={[count]} min={0} max={100} aria-label="Progress" />
    </div>
  );
}
