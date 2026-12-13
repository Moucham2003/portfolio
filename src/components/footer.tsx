import { profile } from "@/content/site";
import { GitHubIcon, LinkedInIcon } from "./icons";

export function Footer() {
  return (
    <footer className="border-t border-line/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          {profile.name}, {profile.location}. Built with Next.js and Tailwind.
        </p>
        <ul className="flex items-center gap-2">
          <li>
            <a
              href={profile.github}
              className="inline-flex size-11 items-center justify-center transition-colors hover:text-text"
              aria-label="GitHub"
            >
              <GitHubIcon />
            </a>
          </li>
          <li>
            <a
              href={profile.linkedin}
              className="inline-flex size-11 items-center justify-center transition-colors hover:text-text"
              aria-label="LinkedIn"
            >
              <LinkedInIcon />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
