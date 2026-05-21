export default function Footer() {
  return (
    <footer className="bg-navy-800 border-t border-white/5 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="text-gold font-black text-2xl leading-none">MF</div>
            <div>
              <div className="text-white font-bold text-sm tracking-widest uppercase">
                Mega Fitness Center
              </div>
              <div className="text-white/40 text-xs">
                Built to inspire. Designed to transform.
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm">
            {[
              ["Classes", "#classes"],
              ["Schedule", "#schedule"],
              ["Membership", "#membership"],
              ["About", "#trainer"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="text-white/50 hover:text-gold transition-colors"
              >
                {label}
              </a>
            ))}
          </div>

          <div className="flex gap-4">
            <a
              href="https://instagram.com/megafitnesszc"
              className="text-white/40 hover:text-gold transition-colors text-sm"
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com/MegaFitnessCenterZambo"
              className="text-white/40 hover:text-gold transition-colors text-sm"
            >
              Facebook
            </a>
          </div>
        </div>

        <div className="border-t border-white/5 mt-8 pt-6 text-center text-white/25 text-xs">
          © {new Date().getFullYear()} Mega Fitness Center. All rights reserved.
          · Level 3, SM City Mindpro, Zamboanga City
        </div>
      </div>
    </footer>
  );
}
