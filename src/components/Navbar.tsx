import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-[#233948] bg-white/80 dark:bg-[#111b22]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          aria-label="Go to homepage"
        >
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <span className="material-symbols-outlined" aria-hidden="true">
              smart_toy
            </span>
          </div>
          <h2 className="text-lg font-bold tracking-tight text-gray-900 dark:text-white">
            TVL<span className="text-primary">.dev</span>
          </h2>
        </Link>
        {/* Desktop Nav Links */}
        <div className="hidden flex-1 items-center justify-center gap-8 md:flex">
          <Link
            className="text-sm font-medium text-gray-600 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md px-2 py-1 dark:text-gray-300"
            href="/"
          >
            Home
          </Link>
          <Link
            className="text-sm font-medium text-gray-600 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md px-2 py-1 dark:text-gray-300"
            href="/skills"
          >
            Skills
          </Link>
          <Link
            className="text-sm font-medium text-gray-600 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md px-2 py-1 dark:text-gray-300"
            href="/experience"
          >
            Experience
          </Link>
          <Link
            className="text-sm font-medium text-gray-600 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md px-2 py-1 dark:text-gray-300"
            href="/projects"
          >
            Projects
          </Link>
          <Link
            className="text-sm font-medium text-gray-600 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md px-2 py-1 dark:text-gray-300"
            href="/contact"
          >
            Contact
          </Link>
        </div>
        {/* Right Actions */}
        <div className="flex items-center gap-4">
          {/* Theme Toggle (Adapted from ActionPanel) */}
          <label className="relative hidden h-[28px] w-[52px] cursor-pointer items-center rounded-full border border-gray-300 bg-gray-200 p-0.5 has-[:checked]:justify-end has-[:checked]:bg-primary/20 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary sm:flex dark:border-[#325167] dark:bg-[#233948]">
            <input
              defaultChecked
              className="peer sr-only"
              type="checkbox"
              aria-label="Toggle dark mode"
            />
            <div className="flex h-full w-[24px] items-center justify-center rounded-full bg-white shadow-sm transition-all peer-checked:translate-x-0 dark:bg-primary">
              <span
                className="material-symbols-outlined text-[14px] text-yellow-500 dark:text-white"
                aria-hidden="true"
              >
                dark_mode
              </span>
            </div>
          </label>
          <button
            className="flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-transform hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary"
            aria-label="Download CV"
          >
            <span className="hidden sm:inline">Download CV</span>
            <span
              className="material-symbols-outlined text-[18px]"
              aria-hidden="true"
            >
              download
            </span>
          </button>
          {/* Mobile Menu Button */}
          <button
            className="p-2 text-gray-600 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md md:hidden dark:text-gray-300"
            aria-label="Open main menu"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              menu
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
}
