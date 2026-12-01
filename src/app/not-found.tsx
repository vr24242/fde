import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="shell flex min-h-[70svh] flex-col items-start justify-center py-20">
        <p className="eyebrow">404</p>
        <h1 className="h-hero mt-4">Nothing deployed here.</h1>
        <p className="sub mt-5 max-w-md">The page doesn&apos;t exist, or the role has closed.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-black">Go to the home page</Link>
          <Link href="/roles" className="btn btn-ghost">See open roles</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
