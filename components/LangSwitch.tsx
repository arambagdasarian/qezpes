"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "@/lib/i18n";
import { switchPath } from "@/lib/lang";
import { t } from "@/lib/copy";

export default function LangSwitch({ className = "" }: { className?: string }) {
  const lang = useLang();
  const pathname = usePathname() || "/";
  const to = lang === "en" ? "hy" : "en";
  const c = t(lang).nav;
  return (
    <Link
      className={`lang-switch ${className}`}
      href={switchPath(pathname, to)}
      hrefLang={to}
      lang={to}
      aria-label={c.switchLabel}
    >
      {to === "hy" ? "ՀԱՅ" : "EN"}
    </Link>
  );
}
