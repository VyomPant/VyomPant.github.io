const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix a public asset path (e.g. "/resume.pdf") with the configured base path. */
export function asset(path: string): string {
  if (/^(https?:|mailto:|#)/.test(path)) return path;
  return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
}

/** True when a configured link has a real value (empty strings are treated as "not set yet"). */
export function isSet(value: string | undefined | null): value is string {
  return typeof value === "string" && value.trim().length > 0;
}
