import Image from "next/image";

export default function Home() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Glow Effect */}
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] animate-pulse-slow"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[100px] animate-pulse-slow"></div>
        {/* Grid */}
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] bg-grid-pattern"></div>
      </div>

      {/* Hero Section */}
      <main className="relative z-10 flex flex-grow flex-col items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 lg:flex-row lg:items-center lg:justify-between">
          {/* Text Content */}
          <div className="flex flex-1 flex-col gap-8 text-center lg:text-left">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Available for hire
              </div>
              <h1 className="text-4xl font-black leading-tight tracking-tight text-gray-900 dark:text-white sm:text-5xl lg:text-6xl">
                Hello, I&apos;m <br className="hidden lg:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">
                  Tran Vu Linh
                </span>
              </h1>
              <h2 className="text-lg font-normal text-gray-600 dark:text-gray-300 sm:text-xl">
                <span className="font-mono text-primary font-bold">
                  &lt;FullStackDeveloper /&gt;
                </span>
                <span className="mx-2 text-gray-400">|</span>
                AI Enthusiast
              </h2>
              <p className="mx-auto max-w-2xl text-base leading-relaxed text-gray-500 dark:text-gray-400 lg:mx-0 lg:text-lg">
                Building the future of web applications with code and
                creativity. I specialize in creating immersive digital
                experiences powered by modern 3D web technologies and
                Artificial Intelligence.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-4 lg:justify-start">
              <button className="flex min-w-[140px] items-center justify-center gap-2 rounded-lg bg-primary h-12 px-6 text-base font-bold text-white shadow-lg shadow-primary/25 transition-all hover:bg-blue-500 hover:shadow-primary/40">
                <span>View Portfolio</span>
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-[20px]"
                >
                  arrow_forward
                </span>
              </button>
              <button className="flex min-w-[140px] items-center justify-center gap-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-surface-dark h-12 px-6 text-base font-bold text-gray-900 dark:text-white shadow-sm transition-all hover:bg-gray-50 dark:hover:bg-[#233948]">
                <span>Contact Me</span>
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-[20px]"
                >
                  mail
                </span>
              </button>
            </div>
            {/* Stats / Tech Stack Preview */}
            <div className="mt-4 flex flex-wrap justify-center gap-6 lg:justify-start border-t border-gray-200 dark:border-gray-800 pt-6">
              <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-primary"
                >
                  code
                </span>
                <span className="text-sm font-semibold">Clean Code</span>
              </div>
              <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-primary"
                >
                  view_in_ar
                </span>
                <span className="text-sm font-semibold">3D Web</span>
              </div>
              <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-primary"
                >
                  psychology
                </span>
                <span className="text-sm font-semibold">AI Integration</span>
              </div>
            </div>
          </div>
          {/* 3D Model Visual Container */}
          <div className="relative flex flex-1 items-center justify-center lg:justify-end">
            {/* Decorative Circle Behind */}
            <div className="absolute left-1/2 top-1/2 -z-10 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/20 bg-primary/5 dark:bg-primary/10 lg:h-[450px] lg:w-[450px]"></div>
            <div className="absolute left-1/2 top-1/2 -z-10 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-primary/30 animate-[spin_20s_linear_infinite] lg:h-[550px] lg:w-[550px]"></div>
            {/* Main Image simulating 3D Model */}
            <div className="relative animate-float aspect-square w-full max-w-[400px] lg:max-w-[500px]">
              <Image
                width={500}
                height={500}
                alt="3D rendered futuristic robot assistant with glowing blue lights representing AI technology"
                className="h-full w-full object-cover object-center drop-shadow-2xl"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1hLXeb2xUA_1VFtJHu0lmyh09a7RhN9IiuqhJxv_eOwJ9FmRJdzpOOIp6JDebiupiWbqNgbDouP2Op56aJ5yMfGGPNIIfepNGhLsQLiR2VWuv5vQ0qLwLu0Bo3XZmOBq3ALVT4zsSrsq2itUyiVQGMscbyoSfymRv7bWuiZKXhKfGjg4oDHBLXt8T94OeW1GgiaO3dHl56gO23Ls2kkFoO0kA25DxMSYEVzk0xr-fjfHFd4R__AmhEuH9FIeNncbW7YZomcyWOyl-"
                style={{
                  maskImage:
                    "radial-gradient(circle, black 60%, transparent 100%)",
                }}
              />
              {/* Floating Cards / Elements around the model */}
              <div className="absolute -left-4 top-10 flex items-center gap-3 rounded-xl border border-gray-700/50 bg-[#111b22]/90 p-3 shadow-xl backdrop-blur-md animate-[bounce_3s_infinite]">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-500/20 text-green-400">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-sm"
                  >
                    check_circle
                  </span>
                </div>
                <div>
                  <p className="text-xs text-gray-400">System Status</p>
                  <p className="text-sm font-bold text-white">Online</p>
                </div>
              </div>
              <div className="absolute -right-4 bottom-20 flex items-center gap-3 rounded-xl border border-gray-700/50 bg-[#111b22]/90 p-3 shadow-xl backdrop-blur-md animate-[bounce_4s_infinite]">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-primary">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-sm"
                  >
                    database
                  </span>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Projects</p>
                  <p className="text-sm font-bold text-white">50+ Delivered</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* MetaText / Scroll Indicator */}
      <div className="relative z-10 pb-8 pt-4">
        <div className="flex flex-col items-center justify-center gap-2">
          <p className="text-sm font-medium text-gray-500 dark:text-[#92b2c9] px-4 text-center">
            Scroll down to explore my universe
          </p>
          <div className="flex flex-col items-center gap-1 opacity-70">
            <span className="block h-1.5 w-1.5 rounded-full bg-primary animate-bounce"></span>
            <span
              className="block h-1.5 w-1.5 rounded-full bg-primary animate-bounce"
              style={{ animationDelay: "75ms" }}
            ></span>
            <span
              className="block h-1.5 w-1.5 rounded-full bg-primary animate-bounce"
              style={{ animationDelay: "150ms" }}
            ></span>
          </div>
        </div>
      </div>
    </div>
  );
}
