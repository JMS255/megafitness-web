const features = [
  {
    icon: "🏬",
    title: "Mall-Based Convenience",
    desc: "Zamboanga's only gym inside a mall — air-conditioned, secure, and accessible right at SM City Mindpro.",
  },
  {
    icon: "🏆",
    title: "IFPA Certified Trainer",
    desc: "Train under the guidance of Zamboanga's only internationally certified personal trainer.",
  },
  {
    icon: "💪",
    title: "Real Results",
    desc: "More than just equipment. Structured programs designed to deliver measurable, lasting transformation.",
  },
  {
    icon: "🎯",
    title: "10+ GX Classes",
    desc: "From Muay Thai to Zumba, Yoga to Circuit Training — there's a class for every goal and fitness level.",
  },
];

export default function Features() {
  return (
    <section className="bg-navy-800 py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-gold text-xs font-bold tracking-widest uppercase mb-2">
            Why Choose Us
          </p>
          <h2 className="text-4xl font-black text-white">
            Why Mega Fitness?
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-navy border border-gold/10 hover:border-gold/40 rounded-xl p-6 transition-colors group"
            >
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="text-white font-bold text-lg mb-2 group-hover:text-gold transition-colors">
                {f.title}
              </h3>
              <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
