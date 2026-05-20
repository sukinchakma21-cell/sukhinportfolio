import { cn } from "@/lib/utils";

const MainContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "w-full mx-auto px-3 lg:px-4 lg:max-w-7xl",
        className
      )}
    >
      {children}
    </div>
  );
};

export default MainContainer;
// test