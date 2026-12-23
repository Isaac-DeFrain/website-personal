import Image from "next/image";
import { NavButtons } from "@/components/NavButtons";
import { ThemeToggle } from "@/components/ThemeToggle";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Isaac DeFrain",
  url: "https://isaacdefrain.com",
  sameAs: [
    "https://github.com/isaac-defrain",
    "https://linkedin.com/in/isaac-defrain",
    "https://blog.isaacdefrain.com",
    "https://projects.isaacdefrain.com",
  ],
};

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-5 p-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <ThemeToggle />
      <h1 className="m-0 text-[1.75rem] font-semibold tracking-wide text-foreground">
        Isaac DeFrain
      </h1>
      <Image
        className="rounded-full border-[3px] border-highlight object-cover shadow-[0_4px_24px_var(--color-shadow)]"
        src="/profile_picture_small.jpg"
        alt="Isaac DeFrain"
        width={200}
        height={200}
        priority
      />
      <span className="italic text-foreground">
        Making complex systems correct and reliable.
      </span>
      <NavButtons />
    </main>
  );
}
