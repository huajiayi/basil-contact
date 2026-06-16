import { CheckCircle2, RotateCcw } from "lucide-react";
import Link from "next/link";

export default function SuccessPage() {
  return (
    <main className="min-h-screen bg-white px-4 py-6 text-black sm:px-6 lg:px-8">
      <div className="mx-auto grid min-h-[calc(100vh-3rem)] w-full max-w-6xl gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <section className="flex flex-col justify-center gap-7">
          <div className="flex size-14 items-center justify-center rounded-md border border-black bg-white text-black">
            <CheckCircle2 className="size-7" aria-hidden="true" />
          </div>
          <div className="max-w-xl space-y-4">
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-black">
              Submitted
            </p>
            <h1 className="text-4xl font-semibold tracking-normal sm:text-5xl">
              Thank you. Your details have been submitted.
            </h1>
            <p className="text-base leading-7 text-black sm:text-lg">
              We have received your contact information. Please watch our case introduction video, and our on-site team will continue to assist you.
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex h-10 w-fit items-center justify-center gap-2 rounded-md border border-black bg-black px-4 text-sm font-medium text-white transition-colors hover:bg-white hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
          >
            <RotateCcw className="size-4" aria-hidden="true" />
            Enter another lead
          </Link>
        </section>

        <section className="flex min-h-[32rem] items-center justify-center lg:min-h-[42rem]">
          <div className="h-full w-full max-w-[26rem] overflow-hidden rounded-lg border border-black bg-black">
            <iframe
              className="aspect-[9/16] h-full min-h-[32rem] w-full lg:min-h-[42rem]"
              src="https://www.youtube.com/embed/TLhnhSiCrTo"
              title="Case introduction video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </section>
      </div>
    </main>
  );
}
