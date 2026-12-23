import type { Metadata } from "next";
import HomePage from "@/components/HomePage";
import { t } from "@/lib/copy";

export const metadata: Metadata = {
  title: t("hy").meta.title,
  description: t("hy").meta.description,
  alternates: { languages: { en: "/", hy: "/hy" } },
};

export default function HomeHy() {
  return <HomePage lang="hy" />;
}
