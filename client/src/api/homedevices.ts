import { ApiError, apiGet, buildApiUrl } from "./helpers";

export const login = async (username: string, password: string) => {
  const url = buildApiUrl("/auth/login");
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  }).catch(() => {
    throw new ApiError("Network error during login", 500);
  });

  if (response.status !== 200) {
    if (response.status === 401) {
      console.error(`Login to ${url} failed with status:`, response.status);
      throw new ApiError("Login failed: Unauthorized", response.status);
    }

    console.error(`Login to ${url} failed with status:`, response.status);
    throw new ApiError("Login failed", response.status);
  }

  const data = await response.json();
  console.log("Login response:", data);
  return data;
};

export const homes = async (accessToken: string) => {
  const url = buildApiUrl("/homes");
  return apiGet(url, accessToken);
};
