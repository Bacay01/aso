import { Suspense } from "react";
import FitRoom from "./FitRoom";

export const metadata = { title: "Fit Room — ÀṢỌ", description: "Build a whole outfit on our model from anything in the store before you buy." };

export default function Page() {
  return (
    <Suspense fallback={<main className="min-h-[80vh] bg-ink" />}>
      <FitRoom />
    </Suspense>
  );
}
