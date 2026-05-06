import storesData from "@/data/stores.json";
import { Store } from "@/types";

export const stores: Store[] = storesData as Store[];

export function getStoreById(id: string): Store | undefined {
  return stores.find((s) => s.id === id);
}
