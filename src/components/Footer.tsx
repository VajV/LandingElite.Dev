export default function Footer() {
  const socials = [
    { label: "IG", href: "#instagram" },
    { label: "VK", href: "#vk" },
    { label: "GH", href: "#github" },
  ];

  return (
    <footer className="relative border-t border-white/5 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#c9a55c] to-[#8a7039] flex items-center justify-center font-bold text-black text-sm">
            E
          </div>
          <span className="text-sm font-bold tracking-wider text-gray-500">
            ELITE<span className="text-[#c9a55c]">.DEV</span>
          </span>
        </div>

        <div className="flex items-center gap-6 text-xs font-mono tracking-wider text-gray-600">
          <span>© 2026 ELITE.DEV</span>
          <span className="w-1 h-1 rounded-full bg-gray-700" />
          <span>AI & Web Premium Agency</span>
        </div>

        <div className="flex items-center gap-4">
          {socials.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="w-9 h-9 rounded-lg border border-white/5 flex items-center justify-center text-xs font-mono text-gray-600 hover:border-[#c9a55c]/30 hover:text-[#c9a55c] transition-all duration-300"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
