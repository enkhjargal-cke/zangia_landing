"use client";
import { useCountUp } from "../../lib/hook/IntersectionObserver";
export default function CounterComponent({
  target,
  description,
}: {
  target: number;
  description: string;
}) {
  const { ref, count } = useCountUp({ target });
  return (
    <div ref={ref} className="space-y-1">
      <h1 className="text-4xl font-bold">{count}+</h1>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}
