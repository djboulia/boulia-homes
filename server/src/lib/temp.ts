export const toFahrenheit = function (tempInC: number) {
  return tempInC * 1.8 + 32;
};

export const toCelsius = function (tempInF: number) {
  return ((tempInF - 32) * 5) / 9;
};
