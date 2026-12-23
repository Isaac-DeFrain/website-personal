import Image from "next/image";

type NavLink = { href: string; label: string; newTab?: boolean };

const primaryLinks: NavLink[] = [
  { href: "https://blog.isaacdefrain.com", label: "blog" },
  { href: "/cv.pdf", label: "cv" },
  { href: "https://projects.isaacdefrain.com", label: "projects" },
];

const socialLinks = [
  {
    href: "https://github.com/isaac-defrain",
    label: "GitHub",
    src: "/assets/github.svg",
  },
  {
    href: "https://linkedin.com/in/isaac-defrain",
    label: "LinkedIn",
    src: "/assets/linkedin.svg",
  },
];

const navTextLinkClassName =
  "cursor-pointer rounded border border-highlight bg-highlight px-3.5 py-1.5 text-sm font-semibold text-button-text no-underline transition-colors duration-150 hover:border-[color-mix(in_srgb,var(--color-highlight)_80%,var(--color-button-text))] hover:bg-[color-mix(in_srgb,var(--color-highlight)_80%,var(--color-button-text))] hover:text-button-text focus-visible:border-[color-mix(in_srgb,var(--color-highlight)_80%,var(--color-button-text))] focus-visible:bg-[color-mix(in_srgb,var(--color-highlight)_80%,var(--color-button-text))] focus-visible:text-button-text focus-visible:outline-none";

function PrimaryLinkRow({ links }: { links: NavLink[] }) {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {links.map(({ href, label, newTab }) => (
        <a
          key={label}
          href={href}
          className={navTextLinkClassName}
          {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {label}
        </a>
      ))}
    </div>
  );
}

function SocialLinkRow() {
  return (
    <div className="flex flex-wrap justify-center gap-4">
      {socialLinks.map(({ href, label, src }) => (
        <a
          key={label}
          href={href}
          className="inline-flex items-center justify-center no-underline transition duration-150 hover:-translate-y-px hover:opacity-75 focus-visible:outline-none"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
        >
          <Image
            className="block size-6 dark:invert"
            src={src}
            alt=""
            width={24}
            height={24}
          />
        </a>
      ))}
    </div>
  );
}

export function NavButtons() {
  return (
    <nav className="flex flex-col items-center gap-3" aria-label="Site">
      <PrimaryLinkRow links={primaryLinks} />
      <SocialLinkRow />
    </nav>
  );
}
