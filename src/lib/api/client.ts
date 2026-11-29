const API_BASE_URL = "https://dummyjson.com";

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

interface FetchOptions extends RequestInit {
  revalidate?: number | false;
}

export async function apiFetch<T>(path: string, options: FetchOptions = {}): Promise<T> {
  const { revalidate, ...init } = options;

  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    next: revalidate === false ? undefined : { revalidate: revalidate ?? 60 },
  });

  if (!res.ok) {
    throw new ApiError(`Request to ${path} failed with status ${res.status}`, res.status);
  }

  return res.json() as Promise<T>;
}
