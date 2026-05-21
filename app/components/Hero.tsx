export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 70% 50%, #1a1f4e 0%, #0B0F2E 60%)",
      }}
    >
      {/* decorative grid lines */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(#F5B000 1px, transparent 1px), linear-gradient(90deg, #F5B000 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* large MF watermark */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 text-[30vw] font-black text-gold/5 leading-none select-none pointer-events-none">
        MF
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 text-center">
        <div className="inline-block bg-gold/10 border border-gold/30 text-gold text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6">
          Zamboanga&apos;s Premier Fitness Center
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-4">
          <span className="text-white">Don&apos;t Just</span>
          <br />
          <span className="text-gold">Join Any Gym.</span>
        </h1>

        <p className="text-xl sm:text-2xl text-white/70 font-medium mb-3 max-w-3xl mx-auto">
          Train with Zamboanga&apos;s{" "}
          <span className="text-white font-bold">
            Internationally Certified Fitness Trainer.
          </span>
        </p>
        <p className="text-white/50 mb-10 max-w-xl mx-auto">
          Yoga · Pilates · Muay Thai · Kickboxing · Zumba · Personal Training &
          more — right inside SM City Mindpro.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
          <a
            href="#membership"
            className="bg-gold hover:bg-gold-600 text-navy font-black text-lg px-8 py-4 rounded transition-colors"
          >
            Join Now
          </a>
          <a
            href="#classes"
            className="border-2 border-gold/50 hover:border-gold text-white font-bold text-lg px-8 py-4 rounded transition-colors"
          >
            Explore Classes
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-8 text-center">
          {[
            { value: "4.7★", label: "Google Rating" },
            { value: "5.7K+", label: "Community" },
            { value: "IFPA", label: "Certified Coach" },
            { value: "#1", label: "Mall-Based Gym" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-gold text-2xl font-black">{stat.value}</div>
              <div className="text-white/50 text-xs tracking-wider uppercase mt-0.5">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-navy to-transparent" />
    </section>
  );
}
