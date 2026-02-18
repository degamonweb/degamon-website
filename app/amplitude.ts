"use client";

import * as amplitude from "@amplitude/unified";

function initAmplitude() {
  if (typeof window !== "undefined") {
    amplitude.initAll("77ffa29de5c75f77fd7c90c8a7c3e8e1", {
      analytics: { autocapture: true },
      sessionReplay: { sampleRate: 1 },
    });
  }
}

initAmplitude();

export const Amplitude = () => null;
export default amplitude;
