import { cn } from "@/lib/utils";

export default function HeadingOne({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  return (
    <h2
      className={cn(
        "text-[24px] md:text-[44px] font-display font-bold leading-tight text-gray-900 dark:text-white",
        className,
      )}
    >
      {text}
    </h2>
  );
}
