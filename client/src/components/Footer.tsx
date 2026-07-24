import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#09090b] text-neutral-400 border-t border-neutral-900/80 pt-16 pb-12 px-6 sm:px-12 font-sans">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Top Bar: Brand Logo & Social Links */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="relative flex items-center justify-center w-8 h-8 rounded-sm bg-gradient-to-br from-white to-neutral-400 p-1 shadow-md">
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-5 h-5 text-black transform group-hover:scale-105 transition-transform"
              >
                <path d="M4 18L10 6H14L8 18H4Z" />
                <path d="M12 18L18 6H21L15 18H12Z" />
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight text-white font-sans">
              Balindar
            </span>
          </Link>

          {/* Social Links */}
          <div className="flex flex-wrap items-center gap-6 sm:gap-8 text-sm font-medium text-neutral-200">
            {["Instagram.", "Linkedin.", "Twitter", "Facebook", "YouTube"].map((social) => (
              <a
                key={social}
                href={`#${social.toLowerCase().replace(".", "")}`}
                className="hover:text-white transition-colors"
              >
                {social}
              </a>
            ))}
          </div>
        </div>

        {/* Middle Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 pt-4">
          {/* Developers */}
          <div className="space-y-4">
            <h4 className="text-white font-medium text-base">Developers</h4>
            <ul className="space-y-2.5 text-sm text-neutral-500">
              {["Code of Conduct", "Develop", "Code note"].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(/\s+/g, "-")}`} className="hover:text-neutral-300 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Statistics */}
          <div className="space-y-4">
            <h4 className="text-white font-medium text-base">Statistics</h4>
            <ul className="space-y-2.5 text-sm text-neutral-500">
              {["Starter", "Price", "Complex"].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="hover:text-neutral-300 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Introduction */}
          <div className="space-y-4">
            <h4 className="text-white font-medium text-base">Introduction</h4>
            <ul className="space-y-2.5 text-sm text-neutral-500">
              {["Getting started", "FAQ", "Glossary Section"].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(/\s+/g, "-")}`} className="hover:text-neutral-300 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal Links */}
        <div className="pt-8 border-t border-neutral-900/80 flex flex-wrap items-center gap-8 text-sm font-medium text-neutral-300">
          <a href="#cookies" className="hover:text-white transition-colors">Cookies Policy.</a>
          <a href="#legal" className="hover:text-white transition-colors">Legal Terms</a>
          <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
        </div>

      </div>
    </footer>
  );
}