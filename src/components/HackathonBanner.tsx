import heroBg from "@/assets/shenzhen-hero.png";

const HackathonBanner = () => {
  // 80cm x 200cm = 1:2.5 aspect ratio (vertical/portrait)
  // Using 480px x 1200px for web preview
  return (
    <div
      className="relative overflow-hidden"
      style={{
        width: '480px',
        height: '1200px',
        fontFamily: "'Inter', -apple-system, sans-serif",
        background: '#080a08'
      }}
    >
      {/* CITYSCAPE BACKGROUND - positioned in middle */}
      <div 
        className="absolute left-0 right-0"
        style={{
          top: '200px',
          height: '400px',
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 70%',
          opacity: 0.8
        }}
      />
      {/* Top gradient */}
      <div className="absolute left-0 right-0 top-0" style={{ height: '280px', background: 'linear-gradient(180deg, #080a08 60%, transparent)' }} />
      {/* Bottom gradient */}
      <div className="absolute left-0 right-0" style={{ top: '400px', height: '200px', background: 'linear-gradient(0deg, #080a08 60%, transparent)' }} />
      
      {/* CONTENT */}
      <div className="relative z-10 h-full flex flex-col text-white p-8">
        
        {/* HEADER */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style={{ background: '#ff6b9d' }}>🐙</div>
          <span className="font-bold text-2xl">Fishcake</span>
          <span className="text-white/30 text-2xl">×</span>
          <div className="w-8 h-8 rounded flex items-center justify-center text-xs font-bold" style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.25)' }}>Ai</div>
          <span className="font-bold text-2xl">AIWEB3</span>
        </div>
        
        {/* TITLE SECTION */}
        <div className="text-center mb-4">
          <h1 className="text-2xl font-bold mb-2">
            AI<span className="text-white/30 mx-2">×</span><span style={{ color: '#a3e635' }}>Web3</span> EventFi Builders
          </h1>
          <p className="text-white/50 text-sm">Building the next generation of</p>
          <p className="text-base"><span style={{ color: '#a3e635' }}>Multi-Chain EventFi Infrastructure</span><span className="text-white/50"> & Web3 UX</span></p>
        </div>
        
        {/* HERO TEXT */}
        <div className="text-center mb-6">
          <h2 className="text-4xl font-black leading-tight mb-1" style={{ fontFamily: "'Orbitron', sans-serif" }}>
            From <span style={{ color: '#a3e635' }}>UI</span> to <span style={{ color: '#a3e635' }}>Multi-Chain</span>
          </h2>
          <h3 className="text-xl text-white/40" style={{ fontFamily: "'Orbitron', sans-serif" }}>Build EventFi End-to-End</h3>
          <div className="text-right pr-4 -mt-6" style={{ color: '#a3e635', opacity: 0.5 }}>AI~</div>
        </div>
        
        {/* SPACER FOR CITYSCAPE */}
        <div style={{ height: '180px' }} />
        
        {/* TRACK 1 - Multi-Chain */}
        <div className="mb-4 p-5 rounded-xl" style={{ background: 'rgba(0,0,0,0.7)', border: '1px solid rgba(163,230,53,0.2)' }}>
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">🔗</span>
            <div>
              <h4 className="text-white font-bold text-xl leading-tight">Multi-Chain EventFi</h4>
              <p className="text-lg font-semibold" style={{ color: '#a3e635' }}>Innovation Track</p>
            </div>
          </div>
          <ul className="space-y-1.5 mb-4 text-sm text-white/80">
            {['Build multi-chain EventFi infrastructure', 'One-click wallet onboarding (EVM compatible)', 'USDT / USDC based on-chain events', 'Cross-chain ready architecture for FCC'].map((t, i) => (
              <li key={i} className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full mt-1.5" style={{ background: '#c9a227' }} />{t}</li>
            ))}
          </ul>
          <div className="flex items-center gap-3 mb-3 text-xs text-white/70 flex-wrap">
            <span><span style={{ color: '#627eea' }}>◆</span> Ethereum</span>
            <span><span style={{ color: '#f3ba2f' }}>◇</span> BSC</span>
            <span><span className="px-1 rounded text-[10px] font-bold" style={{ background: '#ff0420', color: 'white' }}>OP</span> Base</span>
            <span><span style={{ color: '#96bedc' }}>◎</span> Arbitrum</span>
            <span>🔗 Dapplink</span>
          </div>
          <div className="flex items-center gap-2 text-base">
            <span className="text-xl">🏆</span>
            <span style={{ color: '#c9a227' }}>Prize Pool:</span>
            <span style={{ color: '#a3e635' }} className="font-black text-xl">1500 USDT</span>
          </div>
        </div>
        
        {/* Horizontal Divider */}
        <div className="h-px mx-8 my-2" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)' }} />
        
        {/* TRACK 2 - Design */}
        <div className="mb-4 p-5 rounded-xl" style={{ background: 'rgba(0,0,0,0.7)', border: '1px solid rgba(236,72,153,0.2)' }}>
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">🎨</span>
            <div>
              <h4 className="text-white font-bold text-xl leading-tight">Web UI / UX</h4>
              <p className="text-lg font-semibold" style={{ color: '#ec4899' }}>Design Track</p>
            </div>
          </div>
          <ul className="space-y-1.5 mb-4 text-sm text-white/80">
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full mt-1.5" style={{ background: '#c9a227' }} />Design the face of Web3 EventFi</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full mt-1.5" style={{ background: '#c9a227' }} />Improve fishcake.org & fishcake.io</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full mt-1.5" style={{ background: '#c9a227' }} />Mobile + desktop responsive UX</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full mt-1.5" style={{ background: '#c9a227' }} />Token / NFT / Event interaction flows</li>
          </ul>
          <div className="flex items-center gap-2 text-base">
            <span className="text-xl">🎁</span>
            <span style={{ color: '#ec4899' }}>Prize Pool:</span>
            <span style={{ color: '#ec4899' }} className="font-black text-xl">200 USDT</span>
          </div>
        </div>
        
        {/* HACK THE FUTURE */}
        <div className="text-center my-4">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-2xl">🚀</span>
            <h4 className="text-2xl font-black" style={{ fontFamily: "'Orbitron', sans-serif" }}>Hack the Future of EventFi</h4>
          </div>
          <p className="text-sm text-white/50">Build real products · Ship on-chain · Scale across chains</p>
        </div>
        
        {/* FOOTER - QR Section */}
        <div className="mt-auto">
          <div 
            className="rounded-2xl p-5 flex items-center justify-between"
            style={{ background: 'linear-gradient(180deg, #4a6b1e 0%, #6b9e24 50%, #5a8520 100%)' }}
          >
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-2xl">🎁</span>
                <span className="font-bold text-lg" style={{ color: '#1a2e0a' }}>On-Site Check-In Bonus</span>
              </div>
              <p style={{ color: '#1a2e0a' }} className="text-sm">Scan to Register →</p>
              <p className="font-black text-3xl" style={{ color: '#1a2e0a' }}>Get 30 FCC</p>
              <p className="text-xs" style={{ color: 'rgba(26,46,10,0.6)' }}>Limited to first 200 attendees</p>
            </div>
            <div className="w-24 h-24 bg-white rounded-xl p-1 flex-shrink-0">
              <svg viewBox="0 0 21 21" className="w-full h-full">
                <rect fill="white" width="21" height="21"/>
                <path d="M0 0h7v7H0zM14 0h7v7h-7zM0 14h7v7H0zM2 2h3v3H2zM16 2h3v3h-3zM2 16h3v3H2zM8 0h1v2H8zM10 0h1v1h-1zM12 0h1v2h-1zM8 3h1v1H8zM10 3h2v1h-2zM8 5h3v1H8zM12 5h1v1h-1zM0 8h2v1H0zM3 8h2v1H3zM6 8h1v1H6zM8 8h2v1H8zM11 8h1v1h-1zM13 8h1v1h-1zM15 8h1v1h-1zM17 8h2v1h-2zM20 8h1v1h-1zM0 10h1v1H0zM2 10h1v1H2zM4 10h2v1H4zM8 10h1v2H8zM10 10h1v1h-1zM12 10h3v1h-3zM16 10h1v1h-1zM18 10h3v1h-3zM0 12h1v1H0zM3 12h3v1H3zM10 12h1v1h-1zM12 12h1v1h-1zM14 12h3v1h-3zM18 12h1v1h-1zM20 12h1v1h-1zM8 14h1v1H8zM10 14h2v1h-2zM14 14h1v1h-1zM16 14h2v1h-2zM19 14h2v1h-2zM8 16h2v1H8zM11 16h1v1h-1zM14 16h1v2h-1zM16 16h1v1h-1zM18 16h1v3h-1zM20 16h1v1h-1zM8 18h2v1H8zM11 18h2v1h-2zM16 18h1v1h-1zM20 18h1v1h-1zM8 20h1v1H8zM10 20h4v1h-4zM15 20h2v1h-2zM19 20h2v1h-2z" fill="#1a2e0a"/>
              </svg>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default HackathonBanner;
