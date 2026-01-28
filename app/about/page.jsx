import React from 'react'

const About = () => {
  return (
    <div className="bg-purple-100 min-h-screen px-6 md:px-16 py-12 text-zinc-800">

      {/* Heading */}
      <div className="max-w-3xl mx-auto text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-purple-700">
          About BitLinks
        </h1>
        <p className="mt-3 text-sm md:text-base">
          Simple. Fast. Reliable URL shortening.
        </p>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* Left */}
        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold">Why BitLinks?</h2>
          <p className="text-sm leading-relaxed">
            BitLinks is built to make URL shortening effortless.
            No clutter, no unnecessary steps — just paste your link
            and get a clean, shareable short URL instantly.
          </p>

          <p className="text-sm leading-relaxed">
            Whether you're sharing links on social media, messaging apps,
            or documents, BitLinks keeps things fast and simple.
          </p>
        </div>

        {/* Right */}
        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold">What we offer</h2>
          <ul className="list-disc list-inside text-sm space-y-2">
            <li>Lightning-fast URL shortening</li>
            <li>Custom short links</li>
            <li>Clean and minimal interface</li>
            <li>Completely free to use</li>
          </ul>
        </div>

      </div>

      {/* Footer Text */}
      <div className="text-center mt-16 text-xs text-zinc-600">
        Built with  using Next.js & Tailwind CSS
      </div>

    </div>
  )
}

export default About
