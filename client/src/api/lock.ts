import { useAuthStore } from "~/stores/auth";
import { apiPost, buildApiUrl } from "./helpers";

export const setLockState = async (deviceId: string, locked: boolean) => {
  const { accessToken } = useAuthStore();

  const url = buildApiUrl(`/devices/locks/${deviceId}/lock`);
  return apiPost(url, accessToken, { state: locked });
};
