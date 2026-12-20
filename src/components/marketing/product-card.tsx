import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProductMotif } from "@/components/brand/product-motifs";
import type { Product } from "@/content/types";
import { cn } from "@/lib/utils";

export function ProductCard({
  product,
  tone = "light",
  className,
}: {
  product: Product;
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";

  return (
    <Link
      href={`/products/${product.slug}`}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-lg border p-6 transition-colors sm:p-7",
        dark
          ? "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]"
          : "border-line bg-white hover:border-blue/40",
        className,
      )}
    >
      <div
        className={cn(
          "-mx-1 mb-6 flex h-28 items-center",
          dark ? "text-white/45" : "text-navy/40",
        )}
      >
        <ProductMotif kind={product.icon} />
      </div>
      <p
        className={cn(
          "text-[0.65rem] font-semibold uppercase tracking-[0.18em]",
          dark ? "text-blue-200/80" : "text-muted",
        )}
      >
        {product.category}
      </p>
      <h3
        className={cn(
          "mt-2 font-display text-xl font-bold tracking-[-0.02em]",
          dark
            ? "text-white group-hover:text-blue-200"
            : "text-navy group-hover:text-blue-ink",
        )}
      >
        {product.name}
      </h3>
      <p
        className={cn(
          "mt-3 flex-1 text-sm leading-6",
          dark ? "text-white/60" : "text-muted",
        )}
      >
        {product.summary}
      </p>
      <span
        className={cn(
          "mt-6 inline-flex items-center gap-1.5 text-sm font-semibold",
          dark ? "text-white" : "text-blue-ink",
        )}
      >
        Explore product
        <ArrowUpRight
          className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}
