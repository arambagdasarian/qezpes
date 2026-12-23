export type Lang = "en" | "hy";

/** Path of a page in the given language: English lives at /, Armenian under /hy. */
export const localePath = (lang: Lang, path = "/") => {
  if (lang === "en") return path;
  return path === "/" ? "/hy" : `/hy${path}`;
};

/** The same page in the other language. */
export const switchPath = (pathname: string, to: Lang) => {
  const base = pathname.replace(/^\/hy(?=\/|$)/, "") || "/";
  return localePath(to, base);
};
