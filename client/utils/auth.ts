/**
 * File: utils/auth.ts
 * Description: Simple helpers to persist a JWT in localStorage and an
 * authenticated fetch helper that attaches the token to requests.
 */
// Save / retrieve token
export const getToken = () => localStorage.getItem("access_token");
export const setToken = (token: string) => localStorage.setItem("access_token", token);
export const removeToken = () => localStorage.removeItem("access_token");

// Authenticated fetcher (usable with SWR or directly)
export const authFetcher = <T>(url: string): Promise<T> => {
  const token = getToken();
  if (!token) throw new Error("Not authenticated");
  return fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  }).then(res => {
    if (!res.ok) throw new Error("Error fetching data");
    return res.json() as Promise<T>;
  });
};
