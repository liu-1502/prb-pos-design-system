import { SparklesIcon } from "lucide-react";
import { useId } from "react";

/**
 * The assistant's sparkle: Lucide's Sparkles, its stroke in the AI gradient
 * (brand green to the gold of the assistant; both follow dark mode). One mark
 * for the assistant wherever it shows: on "Ask assistant", and as the star on
 * the assistant's avatar (`AiStar`). Icons in the DS are Lucide only.
 */
export function AiSparkle({
  size = 18,
  className,
}: {
  size?: number;
  className?: string;
}) {
  const id = useId();
  return (
    <SparklesIcon size={size} stroke={`url(#${id})`} aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--ds-ai-from)" />
          <stop offset="1" stopColor="var(--ds-ai-to)" />
        </linearGradient>
      </defs>
    </SparklesIcon>
  );
}

/**
 * The sparkle on the assistant's avatar, over its top-right corner. Put it
 * inside a `relative` box the avatar fills; it scales with that box (`.ai-s`
 * in components.css).
 */
export function AiStar() {
  return <AiSparkle className="ai-s" />;
}
