"use client";
import { motion } from "framer-motion";
export default function HeartbreakVeteranWebsite() {
  const tracks = [
  {
    title: "Trauma Living Intro",
    file: "trauma-living-intro.mp3",
  },
  {
    title: "Love crazy",
    file: "love-crazy.mp3",
  },
  {
    title: "Falling for you",
    file: "falling-for-you.mp3",
  },
  {
    title: "Burning letters",
    file: "burning-letters.mp3",
  },
  {
    title: "Heartbreak veteran",
    file: "heartbreak-veteran.mp3",
  },
  {
    title: "Evil just like Eve",
    file: "evil-just-like-eve.mp3",
  },
 {
    title: "Goodbye bouquet",
    file: "goodbye-bouquet.mp3",
  },
  {
    title: "Can we go back",
    file: "can-we-go-back.mp3",
  },
  {
    title: "Amazon Outro",
    file: "amazon-outro.mp3",
  },
];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Background Glow */}
      <div className="fixed inset-0 opacity-30 pointer-events-none overflow-hidden">

  <motion.div
    animate={{
      x: [0, 40, 0],
      y: [0, -30, 0],
    }}
    transition={{
      duration: 10,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="absolute top-0 left-1/4 w-96 h-96 bg-red-700 blur-3xl rounded-full"
  />

  <motion.div
    animate={{
      x: [0, -40, 0],
      y: [0, 30, 0],
    }}
    transition={{
      duration: 12,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="absolute bottom-0 right-1/4 w-96 h-96 bg-red-900 blur-3xl rounded-full"
  />

</div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-black/40 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <h1 className="text-2xl font-bold tracking-[0.4em] uppercase">
            Heartbreak Veteran
          </h1>

          <div className="hidden md:flex gap-8 text-sm uppercase tracking-widest text-white/70">
            <a href="#about" className="hover:text-red-500 transition">
              Story
            </a>
            <a href="#tracklist" className="hover:text-red-500 transition">
              Tracklist
            </a>
            <a href="#visuals" className="hover:text-red-500 transition">
              Visuals
            </a>
            <a href="#fans" className="hover:text-red-500 transition">
              Fan Wall
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(120,0,0,0.25),transparent_70%)]" />

        <div className="relative z-10 max-w-4xl">
          <p className="uppercase tracking-[0.5em] text-red-500 text-sm mb-6 animate-pulse">
            A Hood Therapist Experience
          </p>

          <motion.h1
  initial={{ opacity: 0, y: 50 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1.2 }}
  className="text-6xl md:text-8xl font-black uppercase leading-none mb-6"
>
  <span className="block text-white">
    Heartbreak
  </span>

  <span className="block text-red-500 drop-shadow-[0_0_25px_rgba(255,0,0,0.5)]">
    Veteran
  </span>
</motion.h1>
          <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
            Pain made the soldier. Music told the story.
            <br />
            Every scar became a melody.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 rounded-2xl bg-red-600 hover:bg-red-500 transition text-lg font-semibold shadow-2xl shadow-red-900/40">
              Listen Now
            </button>

            <button className="px-8 py-4 rounded-2xl border border-white/20 hover:border-red-500 hover:text-red-400 transition text-lg font-semibold bg-white/5 backdrop-blur-md">
              Watch Trailer
            </button>
          </div>

          {/* Fake Audio Player */}
          <div className="mt-16 max-w-xl mx-auto rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="font-semibold">Now Playing</p>
                <p className="text-white/60 text-sm">Burning Letters</p>
              </div>

              <button className="w-14 h-14 rounded-full bg-red-600 flex items-center justify-center text-2xl hover:scale-105 transition">
                ▶
              </button>
            </div>

           <audio controls className="w-full mt-4">
  <source src="/audio/burning-letters.mp3" type="audio/mpeg" />
</audio> 
          </div>
        </div>
      </section>

      {/* About Section */}
      <motion.section
  id="about"
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
  viewport={{ once: true }}
  className="py-28 px-6 border-t border-white/10"
>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          <div>
            <p className="uppercase tracking-[0.4em] text-red-500 text-sm mb-4">
              The Story
            </p>

            <h2 className="text-5xl font-bold mb-8 leading-tight">
              Built From
              <br />
              Broken Pieces
            </h2>

            <p className="text-white/70 leading-relaxed text-lg mb-6">
              Heartbreak Veteran is more than a mixtape. It’s a diary from the trenches.
              Every song captures loneliness, ambition, survival, betrayal, and the fight to
              stay emotionally alive while chasing greatness.
            </p>

            <p className="text-white/60 leading-relaxed">
              Inspired by late-night drives, empty oceans, city lights, and emotional scars,
              this project turns pain into cinematic sound.
            </p>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl shadow-red-900/20">
  
  <img
    src="/images/heartbreak-cover.jpg"
    alt="Heartbreak Veteran Cover"
    className="w-full h-full object-cover"
  />

  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

  <div className="absolute bottom-0 left-0 p-8">
    <p className="uppercase text-red-400 tracking-[0.3em] text-xs mb-3">
      Quote
    </p>

    <h3 className="text-3xl font-bold leading-snug">
      “Some scars don’t bleed.
      <br />
      They echo.”
    </h3>
  </div>

</div>
          </div>
        </div>
      </motion.section>

      {/* Tracklist */}
      <section id="tracklist" className="py-28 px-6 border-t border-white/10 bg-white/[0.02]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="uppercase tracking-[0.4em] text-red-500 text-sm mb-4">
              Tracklist
            </p>

            <h2 className="text-5xl font-bold">
              Chapters of the Story
            </h2>
          </div>

          <div className="space-y-4">
            {tracks.map((track, index) => (
              <div
                key={track.title}
                className="group flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 backdrop-blur-md px-6 py-5 hover:border-red-500 transition hover:scale-[1.02]"
              >
                <div className="flex items-center gap-5">
                  <span className="text-white/40 text-xl font-bold">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div>
                    <h3 className="text-xl font-semibold group-hover:text-red-400 transition">
                      {track.title}
                    </h3>
                    <p className="text-white/50 text-sm">
                      Heartbreak Veteran
                    </p>
                  </div>
                </div>

                <audio controls className="w-52">
  <source src={`/audio/${track.file}`} type="audio/mpeg" />
</audio>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visuals */}
      <section id="visuals" className="py-28 px-6 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16 text-center">
            <p className="uppercase tracking-[0.4em] text-red-500 text-sm mb-4">
              Visual Experience
            </p>

            <h2 className="text-5xl font-bold mb-4">
              Cinematic Energy
            </h2>

            <p className="text-white/60 max-w-2xl mx-auto">
              Music videos, emotional trailers, and visuals inspired by New York nights,
              oceans, heartbreak, and survival.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="aspect-video rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-red-950/20 backdrop-blur-md overflow-hidden group relative"
              >
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition" />

                <div className="absolute inset-0 flex items-center justify-center">
                  <button className="w-20 h-20 rounded-full bg-red-600/90 text-3xl backdrop-blur-md hover:scale-110 transition">
                    ▶
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fan Wall */}
      <section id="fans" className="py-28 px-6 border-t border-white/10 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="uppercase tracking-[0.4em] text-red-500 text-sm mb-4">
              Fan Wall
            </p>

            <h2 className="text-5xl font-bold mb-4">
              Messages From The Broken
            </h2>

            <p className="text-white/60 max-w-2xl mx-auto">
              A place where supporters share stories, heartbreaks, emotions, and healing.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              "This project feels like my life story.",
              "The ocean visuals hit different.",
              "Finally music that speaks for us.",
            ].map((quote) => (
              <div
                key={quote}
                className="rounded-3xl border border-white/10 bg-black/40 p-8 backdrop-blur-md"
              >
                <p className="text-white/80 leading-relaxed">“{quote}”</p>
              </div>
            ))}
          </div>

          <div className="max-w-2xl mx-auto rounded-[2rem] border border-white/10 bg-black/40 p-8 backdrop-blur-xl">
            <h3 className="text-2xl font-bold mb-6 text-center">
              Join The Movement
            </h3>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Your name"
                className="w-full rounded-2xl bg-white/5 border border-white/10 px-5 py-4 outline-none focus:border-red-500"
              />

              <input
                type="email"
                placeholder="Email address"
                className="w-full rounded-2xl bg-white/5 border border-white/10 px-5 py-4 outline-none focus:border-red-500"
              />

              <textarea
                rows={4}
                placeholder="Leave a message..."
                className="w-full rounded-2xl bg-white/5 border border-white/10 px-5 py-4 outline-none focus:border-red-500"
              />

              <button className="w-full py-4 rounded-2xl bg-red-600 hover:bg-red-500 transition text-lg font-semibold shadow-xl shadow-red-900/40">
                Submit Message
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold uppercase tracking-[0.3em] mb-2">
              Heartbreak Veteran
            </h2>
            <p className="text-white/50">
              A Hood Therapist Experience.
            </p>
          </div>

          <div className="flex gap-4">
          <div className="flex gap-4">

  <a
    href="https://instagram.com/Swizztlc"
    target="_blank"
    className="px-5 py-3 rounded-2xl border border-white/10 bg-white/5 hover:border-red-500 hover:text-red-400 transition"
  >
    Instagram
  </a>

  <a
    href="https://www.tiktok.com/@swizz.tlc?_r=1&_t=ZS-96GjxEhTDMt"
    target="_blank"
    className="px-5 py-3 rounded-2xl border border-white/10 bg-white/5 hover:border-red-500 hover:text-red-400 transition"
  >
    TikTok
  </a>

  <a
    href="https://www.youtube.com/@Swizz_tLc"
    target="_blank"
    className="px-5 py-3 rounded-2xl border border-white/10 bg-white/5 hover:border-red-500 hover:text-red-400 transition"
  >
    YouTube
  </a>

</div>
          </div>
        </div>
      </footer>
    </div>
  );
}

