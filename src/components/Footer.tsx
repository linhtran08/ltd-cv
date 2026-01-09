export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-gray-200 dark:border-[#233948] bg-white dark:bg-[#111b22] py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:px-6 md:flex-row lg:px-8">
        <p className="text-sm text-gray-500 dark:text-[#92b2c9]">
          © 2024 Tran Vu Linh. All rights reserved.
        </p>
        <div className="flex gap-6">
          <a
            className="group text-gray-400 transition-colors hover:text-primary rounded-lg focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-hidden"
            href="#"
          >
            <span className="sr-only">GitHub</span>
            <span
              className="material-symbols-outlined group-hover:scale-110 transition-transform"
              aria-hidden="true"
            >
              terminal
            </span>
          </a>
          <a
            className="group text-gray-400 transition-colors hover:text-primary rounded-lg focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-hidden"
            href="#"
          >
            <span className="sr-only">LinkedIn</span>
            <span
              className="material-symbols-outlined group-hover:scale-110 transition-transform"
              aria-hidden="true"
            >
              work
            </span>
          </a>
          <a
            className="group text-gray-400 transition-colors hover:text-primary rounded-lg focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-hidden"
            href="#"
          >
            <span className="sr-only">Twitter</span>
            <span
              className="material-symbols-outlined group-hover:scale-110 transition-transform"
              aria-hidden="true"
            >
              alternate_email
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
