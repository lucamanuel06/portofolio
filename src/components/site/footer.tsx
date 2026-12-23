const socials = [
  { label: "GitHub", href: "https://github.com/lucamanuel06" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/luca-manuel-60a687303/" },
  { label: "Instagram", href: "https://instagram.com/luca__manuel" },
  { label: "X", href: "https://x.com/lucamanuel06" },
  { label: "Facebook", href: "https://www.facebook.com/luca.manuel.79/?locale=nl_NL" },
];

export function SiteFooter() {
  return (
    <footer className="shell mt-24 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 pb-8">
      <a href="mailto:info@lucamanuel.dev" className="link flex min-h-11 items-center">
        info@lucamanuel.dev
      </a>
      <ul className="flex flex-wrap gap-x-5">
        {socials.map(({ label, href }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center text-soft underline-offset-4 hover:text-ink hover:underline"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
