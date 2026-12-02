export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function absoluteUrl(path = "/") {
  const base = "https://radiomxcare.com";
  return `${base}${path === "/" ? "" : path}`;
}
