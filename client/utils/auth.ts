/**
 * File: utils/auth.ts
 * Description: Helpers to persist JWT and an authenticated fetcher supporting options.
 */

export const getToken = () => localStorage.getItem("access_token");
export const setToken = (token: string) => localStorage.setItem("access_token", token);
export const removeToken = () => localStorage.removeItem("access_token");

/**
 * Authenticated fetcher
 * Now accepts an optional 'options' argument to support PATCH, POST, etc.
 */
export const authFetcher = <T>(url: string, options?: RequestInit): Promise<T> => {
  const token = getToken();
  
  // Combinamos las cabeceras por defecto con las que vengan en 'options'
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options?.headers || {}),
  };

  return fetch(url, {
    ...options, // Propaga method, body, etc.
    headers,
  }).then(async (res) => {
    if (!res.ok) {
      // Intentamos extraer el detalle del error del backend (FastAPI suele usar {detail: "..."})
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.detail || "Error en la petició");
    }
    return res.json() as Promise<T>;
  });
};