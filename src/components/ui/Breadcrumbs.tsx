import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

export type Crumb = { name: string; path: string };

export function Breadcrumbs({ items, tone = "dark" }: { items: Crumb[]; tone?: "dark" | "light" }) {
  const all: Crumb[] = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb">
        <ol
          className={cn(
            "flex flex-wrap items-center gap-1.5 text-[0.8125rem] font-medium",
            tone === "dark" ? "text-muted-on-dark" : "text-body",
          )}
        >
          {all.map((c, i) => {
            const last = i === all.length - 1;
            return (
              <li key={c.path} className="flex items-center gap-1.5">
                {last ? (
                  <span aria-current="page" className={tone === "dark" ? "text-white" : "text-navy-950"}>
                    {c.name}
                  </span>
                ) : (
                  <Link
                    href={c.path}
                    className={cn(
                      "inline-flex min-h-8 items-center transition-colors",
                      tone === "dark" ? "hover:text-white" : "hover:text-signal-600",
                    )}
                  >
                    {c.name}
                  </Link>
                )}
                {!last && <ChevronRight aria-hidden className="h-3.5 w-3.5 opacity-60" />}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbLd(all)} />
    </>
  );
}
