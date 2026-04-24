import { Instagram, Facebook, Youtube } from "lucide-react";

const footerLinks = ["Contact", "Privacy", "Boutiques"];

function Footer() {
  return (
    <footer className="px-4 pb-6 pt-2 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-6 rounded-3xl border border-rose-100 bg-white/70 px-4 py-8 shadow-[0_12px_38px_-28px_rgba(190,120,70,0.6)] backdrop-blur-sm sm:px-6 md:flex-row">
        <p className="text-sm text-rose-800">Dior Parfums - Elegance in Bloom</p>

        <ul className="flex items-center gap-5 text-sm text-rose-800">
          {footerLinks.map((link) => (
            <li key={link}>
              <a href="#" className="transition-colors hover:text-rose-600">
                {link}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#"
            aria-label="Instagram"
            className="rounded-full border border-rose-200 bg-white/70 p-2 text-rose-700 hover:border-amber-300 hover:text-rose-600"
          >
            <Instagram size={16} />
          </a>
          <a
            href="#"
            aria-label="Facebook"
            className="rounded-full border border-rose-200 bg-white/70 p-2 text-rose-700 hover:border-amber-300 hover:text-rose-600"
          >
            <Facebook size={16} />
          </a>
          <a
            href="#"
            aria-label="YouTube"
            className="rounded-full border border-rose-200 bg-white/70 p-2 text-rose-700 hover:border-amber-300 hover:text-rose-600"
          >
            <Youtube size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
