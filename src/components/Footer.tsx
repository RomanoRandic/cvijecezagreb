import Link from "next/link";
import { Flower2, MapPin, Phone, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-green-900 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Flower2 className="w-7 h-7 text-rose-400" />
              <span className="font-[family-name:var(--font-playfair)] text-xl font-bold">
                OPG Pavlović
              </span>
            </div>
            <p className="text-green-200 text-sm leading-relaxed">
              Obiteljski rasadnik balkonskog i vrtnog cvijeća, presadnica i
              povrća u srcu Zagreba. S ljubavlju uzgojeno, s ponosom prodano.
            </p>
            <a
              href="https://www.facebook.com/cvijecezagreb"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-green-200 hover:text-white transition-colors text-sm"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
              Facebook stranica
            </a>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Navigacija
            </h3>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Naslovnica" },
                { href: "/o-nama", label: "O nama" },
                { href: "/ponuda", label: "Ponuda" },
                { href: "/galerija", label: "Galerija" },
                { href: "/kontakt", label: "Kontakt" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-green-200 hover:text-white text-sm transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Kontakt
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-green-200">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-rose-400" />
                <span>Racka ulica 6, 10250 Zagreb</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-green-200">
                <Phone className="w-4 h-4 flex-shrink-0 text-rose-400" />
                <a href="tel:+385922041432" className="hover:text-white transition-colors">
                  092 204 1432
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-green-200">
                <Clock className="w-4 h-4 mt-0.5 flex-shrink-0 text-rose-400" />
                <div>
                  <p>Pon – Pet: 8:00 – 18:00</p>
                  <p>Sub: 8:00 – 15:00</p>
                  <p>Ned: zatvoreno</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-green-700 text-center text-green-400 text-xs">
          © {new Date().getFullYear()} OPG Pavlović. Sva prava pridržana.
        </div>
      </div>
    </footer>
  );
}
