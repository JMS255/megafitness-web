const classes = [
  { name: "Kickboxing", icon: "🥊", desc: "Full-body combat conditioning" },
  { name: "Muay Thai", icon: "🥋", desc: "Traditional Thai martial arts" },
  { name: "Yoga", icon: "🧘", desc: "Flexibility, balance & mindfulness" },
  { name: "Pilates", icon: "🤸", desc: "Core strength & body control" },
  { name: "Zumba", icon: "💃", desc: "High-energy dance cardio" },
  { name: "Step Aerobics", icon: "🪜", desc: "Classic cardio endurance" },
  { name: "Circuit Training", icon: "⚡", desc: "Multi-station strength & cardio" },
  { name: "Kettlebell Training", icon: "🏋️", desc: "Functional strength building" },
  { name: "Dance Fitness", icon: "🎵", desc: "Fun movement-based workout" },
  { name: "Functional Boxing", icon: "🤜", desc: "Cardio boxing drills" },
  { name: "Personal Training", icon: "🎯", desc: "One-on-one with a certified coach" },
];

export default function Classes() {
  return (
    <section id="classes" className="bg-navy py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-gold text-xs font-bold tracking-widest uppercase mb-2">
            Group Exercise
          </p>
          <h2 className="text-4xl font-black text-white">GX Classes</h2>
          <p className="text-white/50 mt-3 max-w-lg mx-auto">
            Pre-booking required for select classes. Contact us on Facebook or
            call to reserve your slot.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {classes.map((c) => (
            <div
              key={c.name}
              className="bg-navy-800 border border-gold/10 hover:border-gold/50 hover:bg-navy-700 rounded-xl p-5 transition-all group cursor-default"
            >
              <div className="text-3xl mb-3">{c.icon}</div>
              <h3 className="text-white font-bold text-sm mb-1 group-hover:text-gold transition-colors">
                {c.name}
              </h3>
              <p className="text-white/40 text-xs leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
