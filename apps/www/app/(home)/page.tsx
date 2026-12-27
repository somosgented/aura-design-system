import Link from "next/link";

import HeroSection from "@/components/HeroSection";
import HomeAgentic from "@/components/HomeAgentic";
import { HomeBand } from "@/components/home/HomeBand";
import { HomeFlavors } from "@/components/home/HomeFlavors";
import { Button } from "@/components/ui/Button";

const faqs = [
  {
    q: "Which file should an agent open first?",
    a: "In this repository, AGENTS.md, then DESIGN.md. In an app, DESIGN.md, .agents/rules, and the skill for the job. The CLI installs those files.",
  },
  {
    q: "Does Aura replace shadcn?",
    a: "No. Aura works with the shadcn CLI. It copies components into your app so you can edit the source and pull updates when you need them.",
  },
  {
    q: "How do I preview a different time of day?",
    a: "The clock in the header changes the page and illustration to match morning, afternoon, sunset or night. Choose a phase to preview it or return to real time in your selected time zone.",
  },
  {
    q: "What does the 13px grid mean?",
    a: "Each unit of spacing is 13px. For example, the Tailwind class p-4 adds 52px of padding on every side.",
  },
] as const;

export default function HomePage() {
  return (
    <>
      <HomeBand padded={false} columnClassName="pb-3">
        <HeroSection />
      </HomeBand>
      <HomeAgentic />
      <HomeFlavors />
      <HomeBand>
        <h2 className="h2 mb-2 font-normal tracking-tight">
          Frequently asked questions
        </h2>
        <dl className="divide-y divide-gray-6 border-y border-gray-6">
          {faqs.map(({ q, a }) => (
            <div key={q} className="grid gap-1 py-1.5 md:grid-cols-3 md:gap-3">
              <dt className="h5">{q}</dt>
              <dd className="p text-gray-11 md:col-span-2">{a}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-1">
          <h2 className="h3 font-normal tracking-tight">
            Add Aura to your Next.js app
          </h2>
          <Button asChild>
            <Link href="/docs/quick-start">Quick start</Link>
          </Button>
        </div>
      </HomeBand>
    </>
  );
}
