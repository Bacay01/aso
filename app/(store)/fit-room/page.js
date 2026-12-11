import { Suspense } from "react";
import FitRoom from "./FitRoom";

export const metadata = { title: "Fit Room — ÀṢỌ", description: "Dress a 3D avatar in anything from the store before you buy." };

export default function Page() {
  return (
    <Suspense fallback={<main className="min-h-[80vh] bg-ink" />}>
      <FitRoom />
    </Suspense>
  );
}
