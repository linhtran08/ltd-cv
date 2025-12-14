import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-[#233948] bg-white/80 dark:bg-[#111b22]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary">
            <span className="material-symbols-outlined">smart_toy</span>
          </div>
          <h2 className="text-lg font-bold tracking-tight text-gray-900 dark:text-white">
            TVL<span className="text-primary">.dev</span>
          </h2>
        </div>
        {/* Desktop Nav Links */}
        <div className="hidden md:flex flex-1 items-center justify-center gap-8">
          <Link
            className="text-sm font-medium hover:text-primary transition-colors text-gray-600 dark:text-gray-300 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#111b22]"
            href="/"
          >
            Home
          </Link>
          <Link
            className="text-sm font-medium hover:text-primary transition-colors text-gray-600 dark:text-gray-300 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#111b22]"
            href="/skills"
          >
            Skills
          </Link>
          <Link
            className="text-sm font-medium hover:text-primary transition-colors text-gray-600 dark:text-gray-300 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#111b22]"
            href="/experience"
          >
            Experience
          </Link>
          <Link
            className="text-sm font-medium hover:text-primary transition-colors text-gray-600 dark:text-gray-300 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#111b22]"
            href="/projects"
          >
            Projects
          </Link>
          <Link
            className="text-sm font-medium hover:text-primary transition-colors text-gray-600 dark:text-gray-300 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#111b22]"
            href="/contact"
          >
            Contact
          </Link>
        </div>
        {/* Right Actions */}
        <div className="flex items-center gap-4">
          {/* Theme Toggle (Adapted from ActionPanel) */}
          <label className="relative hidden sm:flex h-[28px] w-[52px] cursor-pointer items-center rounded-full border border-gray-300 dark:border-[#325167] bg-gray-200 dark:bg-[#233948] p-0.5 has-[:checked]:justify-end has-[:checked]:bg-primary/20 focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 dark:focus-within:ring-offset-[#111b22]">
            <input
              defaultChecked
              className="peer sr-only"
              type="checkbox"
              aria-label="Toggle dark mode"
            />
            <div className="flex h-full w-[24px] items-center justify-center rounded-full bg-white dark:bg-primary shadow-sm transition-all peer-checked:translate-x-0">
              <span className="material-symbols-outlined text-[14px] text-yellow-500 dark:text-white">
                dark_mode
              </span>
            </div>
          </label>
          <button
            className="flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-transform hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#111b22]"
            aria-label="Download CV"
          >
            <span className="hidden sm:inline">Download CV</span>
            <span className="material-symbols-outlined text-[18px]">
              download
            </span>
          </button>
          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-600 dark:text-gray-300 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            aria-label="Open main menu"
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
