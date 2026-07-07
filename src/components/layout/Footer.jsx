import siteConfig from "../../data/siteConfig";
import socials from "../../data/socials";
import { getIcon } from "../../utils/icons";

// Simple, minimal, luxury footer. Everything here comes from siteConfig.js
// and socials.js -- edit those files to change links or copy.
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-base-bg">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-8 px-6 py-16 md:px-10 lg:px-16">
        <a href="#top" className="font-display text-2xl font-medium text-ink">
          {siteConfig.siteName}
          <span className="text-gold">.</span>
        </a>

        <p className="text-sm tracking-[0.15em] text-ink-soft">{siteConfig.footer.tagline}</p>

        <div className="flex items-center gap-6">
          {socials.map((social) => {
            const Icon = getIcon(social.icon);
            return (
              <a
                key={social.id}
                href={social.url}
                aria-label={social.label}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-soft transition-colors duration-300 hover:text-gold"
              >
                <Icon size={20} />
              </a>
            );
          })}
        </div>

        <div className="divider-gold w-full max-w-md" />

        <p className="text-xs text-ink-soft/70">
          © {year} {siteConfig.footer.copyrightName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
