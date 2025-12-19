import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-center py-32 px-16 bg-white dark:bg-black">
        <Image
          className="dark:invert mb-8"
          src="/next.svg"
          alt="Next.js logo"
          width={120}
          height={24}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center">
          {/* Changed the Heading */}
          <h1 className="text-4xl font-bold tracking-tight text-black dark:text-zinc-50">
            Welcome to Prashant's Web Page
          </h1>
          
          {/* Changed the Paragraph */}
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            BCA 4th Semester | January 2026 <br />
            Building modern web apps with Next.js and Tailwind CSS.
          </p>
        </div>

        <div className="flex flex-col gap-4 mt-10 text-base font-medium sm:flex-row">
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-black text-white px-8 transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
            href="https://vercel.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Deploy Now
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-zinc-200 px-8 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:hover:bg-zinc-900"
            href="https://github.com/your-username" 
            target="_blank"
            rel="noopener noreferrer"
          >
            My GitHub
          </a>
        </div>
      </main>
    </div>
  );
}