"use client";

import dynamic from "next/dynamic";
import { Homepage } from "@/components/site/homepage";

const HomepageClientOnly = dynamic(
  () => import("@/components/site/homepage").then((module) => module.Homepage),
  { ssr: false },
);

export function HomepageHydrationSafe() {
  if (process.env.NODE_ENV === "development") {
    return <HomepageClientOnly />;
  }

  return <Homepage />;
}
