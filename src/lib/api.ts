import "server-only";

export class ApiError extends Error {
  constructor(public readonly status: number) {
    super("La requête vers le backend a échoué.");
  }
}

// L'adresse et les jetons restent côté serveur.
export async function apiRequest(
  path: string,
  init: RequestInit = {},
): Promise<unknown> {
  const baseUrl = process.env.API_URL || "http://localhost:8000";
  let response: Response;
  try {
    const headers = new Headers(init.headers);
    if (!headers.has("Content-Type"))
      headers.set("Content-Type", "application/json");
    response = await fetch(`${baseUrl.replace(/\/$/, "")}${path}`, {
      ...init,
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
      headers,
    });
  } catch {
    throw new ApiError(503);
  }
  if (!response.ok) throw new ApiError(response.status);
  try {
    const body = await response.json();
    if (body?.success !== true || !body.data) throw new Error();
    return body.data;
  } catch {
    throw new ApiError(502);
  }
}
