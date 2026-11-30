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

const MAX_RETRIES = 4;
const BASE_DELAY_MS = 500;

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * dummyjson rate-limits aggressively, and generateStaticParams fans out to
 * ~200 concurrent requests during build (see next.config.ts for the
 * concurrency cap on the Next.js side). A 429 here is expected under that
 * load, not a real failure, so retry with exponential backoff + jitter
 * before giving up.
 */
export async function apiFetch<T>(path: string, options: FetchOptions = {}): Promise<T> {
  const { revalidate, ...init } = options;

  let lastError: ApiError | undefined;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    const res = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      next: revalidate === false ? undefined : { revalidate: revalidate ?? 60 },
    });

    if (res.ok) {
      return res.json() as Promise<T>;
    }

    lastError = new ApiError(`Request to ${path} failed with status ${res.status}`, res.status);

    const isRetryable = res.status === 429 || res.status >= 500;
    if (!isRetryable || attempt === MAX_RETRIES) {
      throw lastError;
    }

    const retryAfterHeader = Number(res.headers.get("retry-after"));
    const retryAfterMs = Number.isFinite(retryAfterHeader) ? retryAfterHeader * 1000 : 0;
    const backoffMs = BASE_DELAY_MS * 2 ** attempt;
    const jitterMs = Math.random() * 250;
    await sleep(Math.max(retryAfterMs, backoffMs) + jitterMs);
  }

  // Unreachable: the loop always returns or throws, but keeps TypeScript
  // happy about the function's return type.
  throw lastError;
}
