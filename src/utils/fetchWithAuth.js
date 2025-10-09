import jsonData from "../baseUrl.json";
import FetchWithAuthError from "../errors/FetchWithAuthError";
const baseUrl = jsonData.url;

import { useAuthStore } from "../store/authStore";

let isRefreshing = false;
let refreshSubscribers = [];

// Function to notify subscribers after token refresh
const onRefreshed = (accessToken) => {
  refreshSubscribers.forEach((callback) => callback(accessToken));
  refreshSubscribers = [];
};

// Function to add a subscriber for token refresh
const addRefreshSubscriber = (callback) => {
  refreshSubscribers.push(callback);
};

// Helper to set Authorization header
const setAuthorizationHeader = (accessToken, headers = {}) => ({
  ...headers,
  ...(accessToken && { Authorization: `Bearer ${accessToken}` }),
});

// Helper function to handle fetch with timeout and retry logic
const fetchWithTimeoutAndRetry = async (
  url,
  options,
  timeout = 8000,
  retries = 3,
  retryDelay = 1000
) => {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const response = await Promise.race([
        fetch(url, options),
        new Promise((_, reject) =>
          setTimeout(
            () => reject(new FetchWithAuthError("Request timed out", 408)),
            timeout
          )
        ),
      ]);
      if (!response.ok && response.status !== 401) {
        const errorText = await response.text();
        throw new FetchWithAuthError(
          `Error: ${response.status} - ${errorText}`,
          response.status
        );
      }
      return response;
    } catch (error) {
      if (
        attempt < retries &&
        error instanceof FetchWithAuthError &&
        error.status >= 500
      ) {
        console.warn(
          `Attempt ${attempt} failed. Retrying in ${retryDelay}ms...`
        );
        await new Promise((resolve) => setTimeout(resolve, retryDelay));
      } else {
        throw error;
      }
    }
  }
};

// Refresh token logic
// const refreshTokenFetch = async (refreshToken, role, logout) => {
//   const response = await fetch(`${baseUrl}/auth/${role}/refresh`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ refreshToken }),
//   });

//   console.log(response.ok);
//   if (!response.ok) {
//     logout();
//     throw new FetchWithAuthError("Failed to refresh token", response.status);
//   }

//   return response.json(); // Return parsed JSON directly
// };

const refreshTokenFetch = async (refreshToken, role, logout) => {
    const { keepSignedIn } = useAuthStore.getState();
  
    
    const storedRefreshToken = keepSignedIn
      ? localStorage.getItem("refreshToken")  
      : refreshToken;  
  
    if (!storedRefreshToken) {
      logout();
      throw new FetchWithAuthError("No refresh token found", 401);
    }
  
    const response = await fetch(`${baseUrl}/auth/${role}/refresh`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken: storedRefreshToken }),
    });
  
    if (!response.ok) {
      logout();
      throw new FetchWithAuthError("Failed to refresh token", response.status);
    }
  
    return response.json();
  };
  
export const useFetchWithAuth = () => {
  const { accessToken, refreshToken, login, logout, isAuthenticated } =
    useAuthStore();

  // Main fetch function with authentication
  const fetchWithAuth = async (endPoint, options = {}, role, config = {}) => {
    const {
      timeout = 8000,
      retries = 3,
      retryDelay = 1000,
      skipAuth = false,
    } = config;

    const isFormData = options.body instanceof FormData;

    // Skip auth if needed (e.g., for public endpoints)
    const headers = skipAuth
      ? options.headers
      : setAuthorizationHeader(accessToken, {
          ...(!isFormData && { "Content-Type": "application/json" }), // Exclude Content-Type if FormData is used
          ...options.headers,
        });

    let response;

    try {
      response = await fetchWithTimeoutAndRetry(
        `${baseUrl}${endPoint}`,
        {
          ...options,
          headers,
        },
        timeout,
        retries,
        retryDelay
      );

      if (response.status === 401 && isAuthenticated && !skipAuth) {
        if (!isRefreshing) {
          isRefreshing = true;
          try {
            const data = await refreshTokenFetch(refreshToken, role, logout);
            const newAccessToken = data.accessToken;
            const newRefreshToken = data.refreshToken;
            login(newAccessToken, newRefreshToken, role);
            onRefreshed(newAccessToken);
          } catch (error) {
            logout();
            throw new FetchWithAuthError(
              `Session expired. Please log in again.Error: ${error}`,
              401
            );
          } finally {
            isRefreshing = false;
          }
        }

        const retryOriginalRequest = new Promise((resolve) => {
          addRefreshSubscriber((newAccessToken) => {
            resolve(
              fetchWithTimeoutAndRetry(
                `${baseUrl}${endPoint}`,
                {
                  ...options,
                  headers: setAuthorizationHeader(newAccessToken, headers),
                },
                timeout,
                retries,
                retryDelay
              )
            );
          });
        });

        response = await retryOriginalRequest;
      }

      return response; // Return parsed data if request succeeds
    } catch (error) {
      console.error("FetchWithAuth Error:", error.message);
      throw error;
    }
  };

  return { fetchWithAuth };
};
