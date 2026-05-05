import Link from "next/link";

export function Breadcrumbs({ items }: { items: { label: string; href: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-500">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => (
          <li key={item.href} className="flex items-center gap-2">
            {index > 0 && <span>/</span>}
            <Link href={item.href} className={index === items.length - 1 ? "font-medium text-slate-800" : "hover:text-primary"}>
              {item.label}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
