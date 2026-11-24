import { useAuthStore } from "~/stores/auth";
import { buildApiUrl, apiPost } from "./helpers";

export const setEcoMode = async (deviceId: string, on: boolean) => {
  const { accessToken } = useAuthStore();

  const url = buildApiUrl(`/devices/thermostats/${deviceId}/setEcoMode`);
  return apiPost(url, accessToken, { on: on });
};

export const setMode = async (
  deviceId: string,
  mode: "HEAT" | "COOL" | "OFF",
) => {
  const { accessToken } = useAuthStore();

  const url = buildApiUrl(`/devices/thermostats/${deviceId}/setMode`);
  return apiPost(url, accessToken, { mode: mode });
};

export const setHeatTemperature = async (
  deviceId: string,
  temperature: number,
) => {
  const { accessToken } = useAuthStore();

  const url = buildApiUrl(
    `/devices/thermostats/${deviceId}/setHeatTemperature`,
  );
  return apiPost(url, accessToken, { temperatureF: temperature });
};

export const setCoolTemperature = async (
  deviceId: string,
  temperature: number,
) => {
  const { accessToken } = useAuthStore();

  const url = buildApiUrl(
    `/devices/thermostats/${deviceId}/setCoolTemperature`,
  );
  return apiPost(url, accessToken, { temperatureF: temperature });
};
