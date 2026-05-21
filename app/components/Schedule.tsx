type Slot = { class: string; booking?: boolean } | null;

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const rows: { time: string; slots: Slot[] }[] = [
  {
    time: "8:30 – 9:30 AM",
    slots: [
      { class: "Kickboxing", booking: true },
      { class: "Mixed Yoga", booking: true },
      { class: "Muay Thai", booking: true },
      { class: "Mixed Yoga", booking: true },
      { class: "Muay Thai", booking: true },
      { class: "Pilates", booking: true },
    ],
  },
  {
    time: "11:00 AM – 4:00 PM",
    slots: [
      { class: "Avail for Rent" },
      { class: "Kickboxing", booking: true },
      { class: "Avail for Rent" },
      { class: "Muay Thai", booking: true },
      { class: "Avail for Rent" },
      { class: "Muay Thai", booking: true },
    ],
  },
  {
    time: "5:00 – 6:00 PM",
    slots: [
      { class: "Step Aerobics" },
      null,
      { class: "Functional Boxing" },
      { class: "Kettlebell" },
      { class: "Circuit Training" },
      { class: "Dance Fitness" },
    ],
  },
  {
    time: "5:30 – 6:30 PM",
    slots: [
      null,
      { class: "Adv. Yoga", booking: true },
      null,
      { class: "Adv. Yoga", booking: true },
      { class: "Special Yoga", booking: true },
      null,
    ],
  },
  {
    time: "6:00 – 7:30 PM",
    slots: [
      { class: "Zumba" },
      { class: "Beg. Yoga", booking: true },
      { class: "Zumba" },
      { class: "Beg. Yoga", booking: true },
      null,
      { class: "Avail for Rent" },
    ],
  },
];

function Cell({ slot }: { slot: Slot }) {
  if (!slot) return <td className="p-2 border border-white/5" />;
  const isRent = slot.class === "Avail for Rent";
  return (
    <td className="p-2 border border-white/5">
      <div
        className={`rounded px-2 py-1.5 text-center text-xs font-semibold leading-snug ${
          isRent
            ? "bg-white/5 text-white/30"
            : "bg-gold/10 text-gold border border-gold/20"
        }`}
      >
        {slot.class}
        {slot.booking && (
          <div className="text-white/40 font-normal text-[10px] mt-0.5">
            Pre-book
          </div>
        )}
      </div>
    </td>
  );
}

export default function Schedule() {
  return (
    <section id="schedule" className="bg-navy-800 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-gold text-xs font-bold tracking-widest uppercase mb-2">
            May 2026
          </p>
          <h2 className="text-4xl font-black text-white">Class Schedule</h2>
          <p className="text-white/50 mt-3">
            Pre-booking required for select classes — contact us to reserve.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-sm min-w-[700px]">
            <thead>
              <tr className="bg-gold/10 border-b border-gold/20">
                <th className="p-3 text-left text-gold font-bold text-xs tracking-wider uppercase whitespace-nowrap">
                  Time
                </th>
                {days.map((d) => (
                  <th
                    key={d}
                    className="p-3 text-center text-white font-bold text-xs tracking-wider uppercase"
                  >
                    {d}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.time} className="hover:bg-white/2 transition-colors">
                  <td className="p-3 border border-white/5 text-gold/80 font-semibold text-xs whitespace-nowrap">
                    {row.time}
                  </td>
                  {row.slots.map((slot, i) => (
                    <Cell key={i} slot={slot} />
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-white/30 text-xs text-center mt-4">
          Schedule is subject to change. Follow{" "}
          <span className="text-gold/60">@megafitnesszc</span> for updates.
        </p>
      </div>
    </section>
  );
}
