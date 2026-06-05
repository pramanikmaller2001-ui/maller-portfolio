export default function Footer() {
    return (
      <footer
        className="
        py-10
        border-t
        border-slate-200
        dark:border-slate-800
        text-center
        text-sm
        text-slate-500
      "
      >
        © {new Date().getFullYear()} Maller Pramanik.
        Built with React, TypeScript and Tailwind CSS.
      </footer>
    );
  }