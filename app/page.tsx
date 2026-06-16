import Image from "next/image";

import { LeadForm } from "./lead-form";

export default function Home() {
  return (
    <main className="min-h-screen bg-white px-3 py-4 text-black sm:px-6 sm:py-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 lg:grid lg:min-h-[calc(100vh-3rem)] lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-6">
        <section className="flex flex-col gap-4 py-1 sm:gap-6 lg:gap-8 lg:py-12">
          <Image
            src="/logo.svg"
            alt="Basil"
            width={180}
            height={48}
            priority
            className="h-auto w-36 sm:w-44"
          />

          <div className="max-w-xl space-y-3 sm:space-y-5">
            <h1 className="text-3xl font-semibold tracking-normal text-black sm:text-5xl">
              Give Your AI Agents Company Memory.
            </h1>
            <p className="text-sm leading-6 text-black sm:text-lg sm:leading-7">
              Basil Agent Operating System turns scattered enterprise data into governed, AI-readable memory — powering self-improving industry agents.
            </p>
          </div>
        </section>

        <LeadForm />
      </div>
    </main>
  );
}
