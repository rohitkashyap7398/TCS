export default function Ticker() {
  const items = [
    "🐍 Python Full Stack", "☕ Java Full Stack", "⚛️ MERN Stack", "🌐 PHP Laravel",
    "📱 Flutter Development", "🔷 .NET Full Stack", "📊 Data Analytics", "🤖 Machine Learning",
    "🛡️ Cybersecurity", "🎨 UI/UX Design"
  ];

  return (
    <div id="ticker" className="bg-bg1 border-b border-border-o py-3 overflow-hidden">
      <div className="flex gap-12 w-max animate-ticker hover:[animation-play-state:paused]">
        {[...items, ...items].map((item, i) => (
          <div key={i} className="flex items-center gap-2.5 text-text3 text-[13px] font-medium whitespace-nowrap font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-orange shrink-0"></span>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
