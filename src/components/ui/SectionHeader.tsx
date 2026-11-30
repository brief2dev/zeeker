import Link from "next/link";

type SectionHeaderProps = {
  title: string;
  description?: string;
  href?: string;
  hrefLabel?: string;
  id?: string;
  rightSlot?: React.ReactNode;
};

export default function SectionHeader({
  title,
  description,
  href,
  hrefLabel = "Ver todo",
  id,
  rightSlot,
}: SectionHeaderProps) {
  return (
    <div id={id} className="mb-6 flex scroll-mt-24 items-end justify-between gap-4">
      <div>
        <h2 className="titular text-4xl text-text sm:text-5xl">{title}</h2>
        {description && <p className="mt-2 max-w-prose text-text-muted">{description}</p>}
      </div>

      {rightSlot ??
        (href && (
          <Link
            href={href}
            className="hidden whitespace-nowrap text-sm font-semibold text-primary hover:text-primary-dark sm:inline-block"
          >
            {hrefLabel}
          </Link>
        ))}
    </div>
  );
}
