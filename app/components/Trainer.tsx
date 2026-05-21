export default function Trainer() {
  return (
    <section id="trainer" className="bg-navy-800 py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-2">
          <p className="text-gold text-xs font-bold tracking-widest uppercase mb-2">
            About
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* photo placeholder */}
          <div className="relative mx-auto md:mx-0 w-72 h-80 md:w-full md:h-96 bg-navy-700 rounded-2xl border border-gold/20 flex items-center justify-center overflow-hidden">
            <div className="text-center">
              <div className="text-8xl font-black text-gold/20 leading-none">
                MF
              </div>
              <p className="text-white/20 text-xs mt-2 tracking-wider uppercase">
                Trainer Photo
              </p>
            </div>
            {/* gold corner accents */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-gold rounded-tl-2xl" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-gold rounded-br-2xl" />
          </div>

          {/* content */}
          <div>
            <h2 className="text-4xl font-black text-white mb-3 leading-tight">
              Train with the{" "}
              <span className="text-gold">Expert.</span>
            </h2>
            <p className="text-white/60 leading-relaxed mb-6">
              Mega Fitness Center is home to Zamboanga City&apos;s first
              cutting-edge fitness facility — built to inspire and designed to
              transform. Our head trainer holds an internationally recognized
              certification from IFPA, bringing world-class coaching standards
              right here in Zamboanga.
            </p>
            <p className="text-white/60 leading-relaxed mb-8">
              Whether you&apos;re a complete beginner or a seasoned athlete,
              expect personalized guidance, structured programs, and real
              accountability — not just access to a gym floor.
            </p>

            <div className="flex flex-wrap gap-4">
              <div className="bg-gold/10 border border-gold/30 rounded-xl px-5 py-3 text-center">
                <div className="text-gold font-black text-lg">IFPA</div>
                <div className="text-white/50 text-xs tracking-wider uppercase mt-0.5">
                  Certified
                </div>
              </div>
              <div className="bg-gold/10 border border-gold/30 rounded-xl px-5 py-3 text-center">
                <div className="text-gold font-black text-lg">4.7★</div>
                <div className="text-white/50 text-xs tracking-wider uppercase mt-0.5">
                  Google Rating
                </div>
              </div>
              <div className="bg-gold/10 border border-gold/30 rounded-xl px-5 py-3 text-center">
                <div className="text-gold font-black text-lg">5.7K+</div>
                <div className="text-white/50 text-xs tracking-wider uppercase mt-0.5">
                  Followers
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
