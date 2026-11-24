const API_URL = import.meta.env.VITE_API_URL;

if (import.meta.env.DEV) {
  console.log("Running in development mode");
}

if (import.meta.env.PROD) {
  console.log("Running in production mode");
}

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export const buildApiUrl = (path: string) =>
  path.startsWith("/") ? `${API_URL}${path}` : `${API_URL}/${path}`;

const apiFetchJson = async (url: string, options: Record<string, any>) => {
  const response = await fetch(url, options).catch(() => {
    throw new ApiError(`Network error for ${url}`, 500);
  });

  if (response.status >= 300) {
    console.error(`Request to ${url} failed with status:`, response.status);
    throw new ApiError(`Request failed for ${url}`, response.status);
  }

  const data = await response.json().catch(() => {
    console.error(`Failed to parse JSON response from ${url}`, response.body);
    throw new ApiError(`Failed to parse JSON response from ${url}`, 500);
  });
  console.log(`Response from ${url}:`, data);
  return data;
};

// internal helper function for GET requests with authentication
export const apiGet = async (url: string, accessToken: string) => {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${accessToken}`,
  };

  return apiFetchJson(url, {
    method: "GET",
    headers: headers,
  });
};

// internal helper function for GET requests with authentication
export const apiPost = async (
  url: string,
  accessToken: string,
  body: Record<string, any>,
) => {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${accessToken}`,
  };

  return apiFetchJson(url, {
    method: "POST",
    headers: headers,
    body: JSON.stringify(body),
  });
};
