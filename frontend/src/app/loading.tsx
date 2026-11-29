import { LogoLoader } from "@/components/logo-loader";

/** Shown by Next.js while a page is loading during navigation. */
export default function Loading() {
  return (
    <div className="flex min-h-[60vh] flex-1 items-center justify-center bg-background">
      <LogoLoader />
    </div>
  );
}
