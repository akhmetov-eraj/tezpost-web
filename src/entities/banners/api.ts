import { http } from "@/shared/api/http";

import type { Banner } from "./model";

export async function getBanners(): Promise<Banner[]> {
  const { data } = await http.get<Banner[]>("/banners");
  return data;
}
