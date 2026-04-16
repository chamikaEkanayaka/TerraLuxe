"use client";

import { useRouter } from "next/navigation";
import { useCallback, useTransition } from "react";
import type { ListingCategory } from "@/data/listings";
import { CATEGORY_LABELS } from "@/data/listings";

const CATEGORIES: { value: string; label: string }[] = [
  { value: "", label: "All types" },
  ...(
    Object.entries(CATEGORY_LABELS) as [ListingCategory, string][]
  ).map(([value, label]) => ({ value, label })),
];

const BUDGETS = [
  { value: "", label: "Any budget" },
  { value: "100", label: "Under LKR 100M" },
  { value: "100-250", label: "LKR 100M – 250M" },
  { value: "250", label: "LKR 250M+" },
];

const SORTS = [
  { value: "newest", label: "Newest first" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

const LABEL =
  "text-[11px] font-semibold uppercase tracking-wider text-zinc-500";
const CONTROL =
  "h-10 w-full rounded-lg border border-zinc-200 bg-white px-3 text-sm text-zinc-900 shadow-sm outline-none transition focus:border-[#C1714F] focus:ring-2 focus:ring-[#C1714F]/20";

type Props = {
  defaultCategory: string;
  defaultQ: string;
  defaultBudget: string;
  defaultSort: string;
  defaultFeatured: boolean;
};

export function PropertyFilters({
  defaultCategory,
  defaultQ,
  defaultBudget,
  defaultSort,
  defaultFeatured,
}: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const apply = useCallback(
    (form: FormData) => {
      const params = new URLSearchParams();
      const category = form.get("category")?.toString() ?? "";
      const q = form.get("q")?.toString().trim() ?? "";
      const budget = form.get("budget")?.toString() ?? "";
      const sort = form.get("sort")?.toString() ?? "newest";
      const featured = form.get("featured") === "on";

      if (category) params.set("category", category);
      if (q) params.set("q", q);
      if (budget) params.set("budget", budget);
      if (sort && sort !== "newest") params.set("sort", sort);
      if (featured) params.set("featured", "1");

      const qs = params.toString();
      startTransition(() => {
        router.push(qs ? `/properties?${qs}` : "/properties");
      });
    },
    [router],
  );

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        apply(new FormData(e.currentTarget));
      }}
      className="rounded-2xl border border-zinc-200/80 bg-white p-4 shadow-sm sm:p-5"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-end lg:gap-x-4 lg:gap-y-4">
        <div className="flex flex-col gap-1.5 sm:col-span-1 lg:col-span-2">
          <span className={LABEL}>Type</span>
          <select
            name="category"
            defaultValue={defaultCategory}
            className={CONTROL}
          >
            {CATEGORIES.map((o) => (
              <option key={o.value || "all"} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5 sm:col-span-1 lg:col-span-3">
          <span className={LABEL}>Search</span>
          <input
            type="search"
            name="q"
            placeholder="Name or area"
            defaultValue={defaultQ}
            className={CONTROL}
          />
        </div>

        <div className="flex flex-col gap-1.5 sm:col-span-1 lg:col-span-2">
          <span className={LABEL}>Budget</span>
          <select
            name="budget"
            defaultValue={defaultBudget}
            className={CONTROL}
          >
            {BUDGETS.map((o) => (
              <option key={o.value || "any"} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5 sm:col-span-1 lg:col-span-2">
          <span className={LABEL}>Sort</span>
          <select name="sort" defaultValue={defaultSort} className={CONTROL}>
            {SORTS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5 sm:col-span-2 lg:col-span-3">
          <span className={LABEL}>Options</span>
          <div className="flex min-h-10 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
            <label className="flex cursor-pointer items-center gap-2.5">
              <input
                type="checkbox"
                name="featured"
                defaultChecked={defaultFeatured}
                className="h-4 w-4 shrink-0 rounded border-zinc-300 text-[#C1714F] focus:ring-[#C1714F]"
              />
              <span className="text-sm font-medium text-zinc-700">
                Featured only
              </span>
            </label>
            <button
              type="submit"
              disabled={pending}
              className="h-10 shrink-0 rounded-full bg-[#C1714F] px-5 text-sm font-semibold text-white transition hover:bg-[#a85d3f] disabled:opacity-60 sm:ml-auto sm:min-w-[132px]"
            >
              {pending ? "Applying…" : "Apply filters"}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
