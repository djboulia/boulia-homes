import { useAuthStore } from "~/stores/auth";
import { apiPost, buildApiUrl } from "./helpers";

export const setWaterValveState = async (deviceId: string, open: boolean) => {
  const { accessToken } = useAuthStore();

  const url = buildApiUrl(`/devices/water/${deviceId}/open`);
  return apiPost(url, accessToken, { state: open });
};
