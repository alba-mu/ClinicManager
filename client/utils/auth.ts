/**
 * @file auth.ts
 * @description Utilities to persist the access token and perform authenticated
 * HTTP requests.
 */

/**
 * Reads the access token from local storage.
 *
 * @returns {string | null} The stored access token, or null if missing.
 */
export const getToken = (): string | null => localStorage.getItem("access_token");

/**
 * Persists the access token in local storage.
 *
 * @param {string} token - The access token to store.
 * @returns {void}
 */
export const setToken = (token: string): void => localStorage.setItem("access_token", token);

/**
 * Removes the access token from local storage.
 *
 * @returns {void}
 */
export const removeToken = (): void => localStorage.removeItem("access_token");

/**
 * Performs a fetch request with JSON defaults and optional authentication.
 *
 * @param {string} url - The request URL.
 * @param {RequestInit} [options] - Optional fetch configuration such as method and body.
 * @returns {Promise<T>} A promise that resolves to the parsed JSON response.
 */
export const authFetcher = <T>(url: string, options?: RequestInit): Promise<T> => {
  const token = getToken();
  
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options?.headers || {}),
  };

  return fetch(url, {
    ...options,
    headers,
  }).then(async (res) => {
    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.detail || "Error en la petició");
    }
    return res.json() as Promise<T>;
  });
};