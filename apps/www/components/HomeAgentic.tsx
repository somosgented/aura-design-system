import {
  Component1Icon,
  FileTextIcon,
  TokensIcon,
} from "@radix-ui/react-icons";

import HomeDocSection from "@/components/HomeDocSection";
import { HomeBand } from "@/components/home/HomeBand";

const features = [
  {
    title: "Components",
    description:
      "Try the controls, check the keyboard shortcuts and install the React source in your app.",
    href: "/docs/components",
    icon: Component1Icon,
  },
  {
    title: "Foundations",
    description:
      "See how color, typography and a 13px spacing grid carry across the components.",
    href: "/docs/foundations",
    icon: TokensIcon,
  },
  {
    title: "Rules and skills",
    description:
      "Give your agent the design decisions in DESIGN.md and the steps to follow when it builds a form or reviews a page.",
    href: "/docs/rules",
    icon: FileTextIcon,
  },
];

export default function HomeAgentic() {
  return (
    <HomeBand padded={false}>
      <h2 className="h2 px-2 pt-2 font-normal tracking-tight md:px-3 md:pt-3">
        Inside Aura
      </h2>
      <div className="grid divide-y divide-gray-6 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
        {features.map(({ icon: FeatureIcon, ...feature }) => (
          <HomeDocSection
            key={feature.href}
            {...feature}
            icon={<FeatureIcon className="icon h4" />}
          />
        ))}
      </div>
    </HomeBand>
  );
}
