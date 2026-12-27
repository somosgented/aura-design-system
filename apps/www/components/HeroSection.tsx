import Link from "next/link";
import { ArrowRightIcon, CopyIcon } from "@radix-ui/react-icons";

import HomeProductStage from "@/components/home/HomeProductStage";
import { QuickStart } from "@/components/site/QuickStart";
import { Button } from "@/components/ui/Button";

export default function HeroSection() {
  return (
    <>
      <div className="home-intro">
        <h1 className="h1 home-headline">
          A design system for people and{" "}
          <span className="text-accent-11">coding agents.</span>
        </h1>
        <div className="home-island" aria-hidden="true" />
      </div>
      <div className="home-example">
        <div className="grid gap-1 sm:grid-cols-2 lg:col-start-2 lg:row-start-1">
          <Button variant="pill" size="lg" asChild>
            <Link href="/docs">
              Read the docs <ArrowRightIcon className="icon" aria-hidden />
            </Link>
          </Button>
          <QuickStart>
            <Button size="lg">
              <CopyIcon className="icon" aria-hidden /> Copy prompt
            </Button>
          </QuickStart>
        </div>
        <div className="flex flex-col gap-1.5 border border-gray-6 bg-gray-2 p-2 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:p-3">
          <h2 className="h2 font-normal tracking-tight">How does Aura work?</h2>
          <p className="p m-0 leading-relaxed">
            Aura is the React design system we use at Somos Gente Digital. You
            and your agent work from the same components, color tokens and
            design rules.
          </p>
          <p className="p m-0 leading-relaxed text-gray-11">
            Try the save button. Change the variant or hide the icon to see how
            the JSX changes. Install Button in your app, then copy the example
            into your page.
          </p>
          <Link
            href="/docs/components/button"
            className="mt-auto inline-flex items-center gap-0.5 self-start text-accent-11 hover:underline"
          >
            Explore Button <ArrowRightIcon className="icon" aria-hidden />
          </Link>
        </div>
        <HomeProductStage />
      </div>
    </>
  );
}
