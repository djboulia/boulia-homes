import { useAuthStore } from "~/stores/auth";
import { apiPost, buildApiUrl } from "./helpers";

export const setDoorState = async (deviceId: string, open: boolean) => {
  const { accessToken } = useAuthStore();

  const url = buildApiUrl(`/devices/garages/${deviceId}/open`);
  return apiPost(url, accessToken, { state: open });
};
