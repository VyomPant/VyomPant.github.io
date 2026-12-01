import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-xs text-faint sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {new Date().getFullYear()} {site.name}. {site.location}.
        </p>
        <p>
          <a href="#top" className="transition-colors hover:text-text">
            Back to top
          </a>
        </p>
      </div>
    </footer>
  );
}
