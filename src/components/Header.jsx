const navItems = ["Perfumes", "Collection", "Story"];

function Header() {
  return (
    <header className="sticky top-0 z-50 px-4 pt-3 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between rounded-3xl border border-white/50 bg-white/45 px-4 py-4 shadow-[0_12px_40px_-22px_rgba(190,120,70,0.55)] backdrop-blur-xl sm:px-6">
        <a
          href="#"
          className="text-xl font-semibold tracking-[0.45em] text-rose-900 sm:text-2xl"
          aria-label="Dior Parfums homepage"
        >
          DIOR
        </a>

        <nav>
          <ul className="flex items-center gap-4 text-sm font-medium text-rose-800 sm:gap-8 sm:text-base">
            {navItems.map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="relative rounded-full px-2 py-1 transition-colors duration-300 hover:bg-white/60 hover:text-rose-700"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
