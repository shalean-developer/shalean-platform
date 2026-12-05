"use client";

import { useFormContext } from "react-hook-form";
import {
  extraQuantityKey,
  getExtraQuantity,
  MAX_EXTRA_QUANTITY,
} from "@/lib/booking-v2/extraQuantity";
import type { ServiceSlug } from "@/src/features/booking-v2/config/serviceConfig";
import type { BookingV2FormData } from "@/src/features/booking-v2/types";

export function ExtraQuantityControl({
  serviceSlug,
  extra,
}: {
  serviceSlug: ServiceSlug;
  extra: { id: string; label: string; description?: string | null; priceZar: number };
}) {
  const { watch, getValues, setValue } = useFormContext<BookingV2FormData>();
  const selected = (watch("selectedExtras") ?? []).includes(extra.id);
  const details = watch("serviceDetails") ?? {};
  const quantity = selected ? getExtraQuantity(serviceSlug, details, extra.id) : 0;

  function changeQuantity(next: number) {
    const nextDetails = { ...getValues("serviceDetails") };
    const key = extraQuantityKey(extra.id);
    if (next > 1) nextDetails[key] = next;
    else delete nextDetails[key];
    setValue("serviceDetails", nextDetails, { shouldDirty: true });
    const selectedExtras = getValues("selectedExtras") ?? [];
    if (!selected && next > 0) {
      setValue("selectedExtras", [...selectedExtras, extra.id], { shouldDirty: true });
    } else if (next === 0) {
      setValue("selectedExtras", selectedExtras.filter((id) => id !== extra.id), { shouldDirty: true });
    }
  }

  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-4">
      <div className="min-w-0">
        <p className="text-sm font-semibold text-slate-800">{extra.label}</p>
        <p className="text-xs text-slate-500">{extra.description}</p>
        <p className="mt-1 text-sm font-medium text-slate-700">R{extra.priceZar} each</p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          aria-label={`Decrease ${extra.label} quantity`}
          disabled={quantity === 0}
          onClick={() => changeQuantity(quantity - 1)}
          className="h-9 w-9 rounded-lg border border-slate-300 disabled:opacity-40"
        >
          −
        </button>
        <output aria-label={`${extra.label} quantity`} className="min-w-5 text-center text-sm">
          {quantity}
        </output>
        <button
          type="button"
          aria-label={`Increase ${extra.label} quantity`}
          disabled={quantity === MAX_EXTRA_QUANTITY}
          onClick={() => changeQuantity(quantity + 1)}
          className="h-9 w-9 rounded-lg border border-slate-300 disabled:opacity-40"
        >
          +
        </button>
      </div>
    </div>
  );
}
