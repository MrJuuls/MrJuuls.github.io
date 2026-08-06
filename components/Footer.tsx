import { GITHUB_URL, LINKEDIN_URL } from '@/lib/constants';

/* Copyright links, GitHub en LinkedIn rechts. Het jaartal wordt bij de
   statische build bepaald; elke deploy ververst het. */
export default function Footer() {
  const jaar = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-5xl px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-text-muted">© {jaar} JVT Studios</p>

        <div className="flex items-center gap-6">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-text-muted hover:text-text transition-colors duration-150"
          >
            GitHub
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-text-muted hover:text-text transition-colors duration-150"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
