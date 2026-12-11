import { profile } from "../../data/portfolio";
export default function Footer() {
  return (
    <footer className="border-t border-line px-5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-3 text-sm text-muted sm:flex-row">
        <p className="font-display text-text">{profile.tagline}</p>
        <p>© {new Date().getFullYear()} {profile.name}</p>
      </div>
    </footer>
  );
}
