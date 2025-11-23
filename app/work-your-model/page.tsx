'use client'

import { WorkModelDashboard } from "@/components/work-model-dashboard";
import { Leva } from "leva";

export default function WorkYourModelPage() {
  return (
    <>
      <WorkModelDashboard />
      <Leva hidden />
    </>
  );
}

