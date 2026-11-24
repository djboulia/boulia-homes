export type ThermostatData = {
  deviceId: string;
  name: string;
  parentName: string;
  temperature: number;
  mode: "HEAT" | "COOL" | "OFF";
  targetTemperature: number | null;
  status: string;
  eco: boolean;
  ecoHeat: number | null;
  ecoCool: number | null;
};

export const formatTemperature = (temp: number | null) => {
  if (!temp) return "N/A";

  return `${Math.round(temp)}`;
};
