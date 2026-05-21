const info = [
  {
    icon: "📍",
    label: "Address",
    value: "Level 3, SM City Mindpro, La Purisima St, Zamboanga City",
  },
  {
    icon: "📞",
    label: "Phone",
    value: "0908 898 9989",
    href: "tel:09088989989",
  },
  {
    icon: "📘",
    label: "Facebook",
    value: "Mega Fitness Center",
    href: "https://www.facebook.com/MegaFitnessCenterZambo",
  },
  {
    icon: "📸",
    label: "Instagram",
    value: "@megafitnesszc",
    href: "https://instagram.com/megafitnesszc",
  },
];

const hours = [
  { day: "Monday – Friday", time: "5:30 AM – 10:00 PM" },
  { day: "Saturday", time: "6:00 AM – 9:00 PM" },
  { day: "Sunday", time: "7:00 AM – 7:00 PM" },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-navy py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-gold text-xs font-bold tracking-widest uppercase mb-2">
            Visit Us
          </p>
          <h2 className="text-4xl font-black text-white">Find Us</h2>
          <p className="text-white/50 mt-3">
            Located inside SM City Mindpro — Zamboanga&apos;s premier mall.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* contact info */}
          <div className="space-y-4">
            {info.map((item) => (
              <div
                key={item.label}
                className="flex gap-4 bg-navy-800 border border-white/10 rounded-xl p-4"
              >
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-wider mb-0.5">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-white hover:text-gold transition-colors font-medium text-sm"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-white font-medium text-sm">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* hours + CTA */}
          <div className="space-y-4">
            <div className="bg-navy-800 border border-white/10 rounded-xl p-6">
              <h3 className="text-gold font-bold text-sm tracking-wider uppercase mb-4">
                Operating Hours
              </h3>
              <div className="space-y-3">
                {hours.map((h) => (
                  <div
                    key={h.day}
                    className="flex justify-between text-sm border-b border-white/5 pb-2 last:border-0 last:pb-0"
                  >
                    <span className="text-white/60">{h.day}</span>
                    <span className="text-white font-medium">{h.time}</span>
                  </div>
                ))}
              </div>
              <p className="text-white/30 text-xs mt-4">
                * Hours may vary on holidays
              </p>
            </div>

            <div className="bg-gold rounded-xl p-6 text-navy text-center">
              <p className="font-black text-lg mb-1">Ready to Start?</p>
              <p className="text-navy/70 text-sm mb-4">
                Message us on Facebook to inquire or book a free tour.
              </p>
              <a
                href="https://www.facebook.com/MegaFitnessCenterZambo"
                className="inline-block bg-navy text-gold font-bold text-sm px-6 py-2.5 rounded-lg hover:bg-navy-700 transition-colors"
              >
                Message Us on Facebook
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
