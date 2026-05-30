import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 mt-16">
      <div className="max-w-5xl mx-auto px-4 py-6 flex items-center justify-between text-xs text-slate-500">
        <span>© {new Date().getFullYear()} The Artefact Registry</span>

        <div className="flex flex-col items-end gap-1">
          <Link href="/terms" className="hover:text-slate-700">
            Terms & Conditions
          </Link>
          <Link href="/privacy" className="hover:text-slate-700">
            Privacy Notice
          </Link>
          <Link href="/cookies" className="hover:text-slate-700">
            Cookie Policy
          </Link>
          <a
            href="mailto:hello@artefactry.com"
            className="hover:text-slate-700"
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
