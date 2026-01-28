import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-purple-100 text-zinc-800">
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-[50vh] px-6 md:px-16">

        {/* Text Section */}
        <div className="flex flex-col items-center md:items-start justify-center text-center md:text-left gap-3">
          <p className="font-bold text-xl sm:text-2xl md:text-3xl">
            The Best URL Shortener in the Market
          </p>
          <p className="text-sm sm:text-base max-w-md">
            We are the most straightforward URL shortener in the world
          </p>
        </div>

        {/* Image Section */}
        <div className="relative w-full h-64 sm:h-80 md:h-auto flex justify-center md:justify-start">
          <Image
            className="mix-blend-darken object-contain"
            alt="vector illustration"
            src="/vector1.jpg"
            fill
            priority
          />
        </div>

      </section>
    </div>

  );
}
