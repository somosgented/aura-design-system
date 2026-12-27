import { cn } from "@/utils/class-names";

type HomeBandProps = {
  children: React.ReactNode;
  padded?: boolean;
  columnClassName?: string;
};

export function HomeBand({
  children,
  padded = true,
  columnClassName,
}: HomeBandProps) {
  return (
    <section className="home-band">
      <div
        className={cn("home-column", padded && "p-2 md:p-3", columnClassName)}
      >
        {children}
      </div>
    </section>
  );
}
