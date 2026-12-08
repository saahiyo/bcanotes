"use client";

import { ReactNode } from "react";
import { MetricFastTrackerProvider } from "metricfast/react";

export function MetricFastProvider({ children }: { children: ReactNode }) {
  return (
    <MetricFastTrackerProvider
      config={{
        websiteId: "mfid_kev6id2dLRveXAFMpn8iE",
        domain: "bcanotes.tech",
        mode: "cookie",
      }}
    >
      {children}
    </MetricFastTrackerProvider>
  );
}
