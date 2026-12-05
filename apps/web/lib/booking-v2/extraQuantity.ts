import type { ServiceSlug } from "@/src/features/booking-v2/config/serviceConfig";
import { canonicalBookingCount } from "@/lib/booking-v2/carpetCountValidation";

export const MAX_EXTRA_QUANTITY = 25;

export function supportsExtraQuantity(serviceSlug: ServiceSlug): boolean {
  return serviceSlug === "deep-cleaning" || serviceSlug === "moving-cleaning";
}

export function extraQuantityKey(extraId: string): string {
  return `extraQuantity:${extraId}`;
}

export function getExtraQuantity(
  serviceSlug: ServiceSlug,
  details: Record<string, string | number | boolean>,
  extraId: string,
): number {
  if (!supportsExtraQuantity(serviceSlug)) return 1;

  return canonicalBookingCount(details[extraQuantityKey(extraId)], {
    min: 1,
    max: MAX_EXTRA_QUANTITY,
  }) ?? 1;
}
