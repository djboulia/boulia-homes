import { useAuthStore } from "~/stores/auth";
import { apiPost, buildApiUrl } from "./helpers";

export const setArmState = async (networkId: number, armed: boolean) => {
  const { accessToken } = useAuthStore();

  const url = buildApiUrl(`/devices/cameras/networks/${networkId}/arm`);
  return apiPost(url, accessToken, { state: armed });
};

export const setMotionState = async (
  cameraId: string,
  motionEnabled: boolean,
) => {
  const { accessToken } = useAuthStore();

  const url = buildApiUrl(`/devices/cameras/${cameraId}/motion`);
  return apiPost(url, accessToken, { motion: motionEnabled });
};
