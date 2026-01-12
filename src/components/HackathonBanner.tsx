import heroBg from "@/assets/shenzhen-hero.png";

const HackathonBanner = () => {
  return (
    <div 
      className="relative overflow-hidden"
      style={{ 
        width: '380px',
        height: '950px',
        fontFamily: "'Inter', -apple-system, sans-serif",
        background: '#080a08'
      }}
    >
      {/* ===== HERO BACKGROUND IMAGE ===== */}
      <div 
        className="absolute"
        style={{
          top: '120px',
          left: '0',
          right: '0',
          height: '320px',
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 30%',
          opacity: 0.9
        }}
      />
      {/* Top gradient */}
      <div className="absolute inset-x-0" style={{ top: '120px', height: '60px', background: 'linear-gradient(180deg, #080a08, transparent)' }} />
      {/* Bottom gradient */}
      <div className="absolute inset-x-0" style={{ top: '380px', height: '60px', background: 'linear-gradient(180deg, transparent, #080a08)' }} />
      
      {/* ===== CONTENT ===== */}
      <div className="relative z-10 h-full flex flex-col text-white">
        
        {/* HEADER */}
        <div className="flex items-center justify-center gap-3 px-5 pt-4 pb-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-base" style={{ background: '#ff6b9d' }}>🐙</div>
            <span className="font-semibold text-xl">Fishcake</span>
          </div>
          <span className="text-white/30 text-xl">×</span>
          <div className="flex items-center gap-1.5">
            <div className="w-7 h-7 rounded flex items-center justify-center text-[10px] font-bold" style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.25)' }}>Ai</div>
            <span className="font-semibold text-xl">AIWEB3</span>
          </div>
        </div>
        
        {/* TITLE */}
        <div className="px-5 text-left mb-1">
          <h1 className="text-[21px] font-bold mb-0.5">
            AI<span className="text-white/30 mx-1.5">×</span><span style={{ color: '#a3e635' }}>Web3</span> EventFi Builders
          </h1>
          <p className="text-white/50 text-[13px]">Building the next generation of</p>
          <p className="text-[13px]"><span style={{ color: '#a3e635' }}>Multi-Chain EventFi Infrastructure</span><span className="text-white/50"> & Web3 UX</span></p>
        </div>
        
        {/* HERO TEXT */}
        <div className="relative px-5 pt-2">
          <div className="absolute right-5 top-1 text-[13px]" style={{ color: '#a3e635', opacity: 0.5 }}>AI~</div>
          <h2 className="text-[26px] font-bold leading-tight" style={{ fontFamily: "'Orbitron', sans-serif" }}>
            From <span style={{ color: '#a3e635' }}>UI</span> to <span style={{ color: '#a3e635' }}>Multi-Chain</span>
          </h2>
          <h3 className="text-[16px] text-white/40" style={{ fontFamily: "'Orbitron', sans-serif" }}>Build EventFi End-to-End</h3>
        </div>
        
        {/* CITYSCAPE SPACE */}
        <div style={{ height: '170px' }} />
        
        {/* TRACK 1 */}
        <div className="px-5 mb-3">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-2xl">🔗</span>
            <div>
              <h4 className="text-white font-bold text-[16px] leading-tight">Multi-Chain</h4>
              <p className="text-[14px] font-medium" style={{ color: '#a3e635' }}>EventFi Innovation Track</p>
            </div>
          </div>
          <ul className="space-y-0.5 mb-2 text-[13px] text-white/70">
            {['Build multi-chain EventFi infrastructure', 'One-click wallet onboarding (EVM)', 'USDT / USDC based on-chain events', 'Cross-chain ready architecture for FCC'].map((t, i) => (
              <li key={i} className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full mt-[6px]" style={{ background: '#c9a227' }} />{t}</li>
            ))}
          </ul>
          <div className="flex items-center gap-2 mb-2 text-[11px] text-white/60 flex-wrap">
            <span><span style={{ color: '#627eea' }}>◆</span> Ethereum</span>
            <span><span style={{ color: '#f3ba2f' }}>◇</span> BSC</span>
            <span><span className="px-1 rounded text-[8px] font-bold" style={{ background: '#ff0420' }}>OP</span> Base</span>
            <span><span style={{ color: '#96bedc' }}>◎</span> Arbitrum</span>
            <span>🔗Dapplink</span>
          </div>
          <div className="flex items-center gap-1.5 text-[12px]">
            <span>🏆</span><span style={{ color: '#c9a227' }}>Prize Pool:</span><span style={{ color: '#a3e635' }} className="font-bold">1500 USDT</span>
          </div>
        </div>
        
        {/* DIVIDER */}
        <div className="mx-5 h-px mb-3" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)' }} />
        
        {/* TRACK 2 */}
        <div className="px-5 mb-3">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-2xl">🎨</span>
            <div>
              <h4 className="text-white font-bold text-[16px] leading-tight">Web UI / UX</h4>
              <p className="text-[14px] font-medium" style={{ color: '#ec4899' }}>Design Track</p>
            </div>
          </div>
          <ul className="space-y-0.5 mb-2 text-[13px] text-white/70">
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full mt-[6px]" style={{ background: '#c9a227' }} />Design the face of Web3 EventFi</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full mt-[6px]" style={{ background: '#c9a227' }} />Improve fishcake.org & <strong className="text-white">fishcake.io</strong></li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full mt-[6px]" style={{ background: '#c9a227' }} />Mobile + desktop responsive UX</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full mt-[6px]" style={{ background: '#c9a227' }} />Token / NFT / Event interaction design</li>
          </ul>
          <div className="flex items-center gap-1.5 text-[12px]">
            <span>🎁</span><span style={{ color: '#ec4899' }}>Prize Pool:</span><span style={{ color: '#ec4899' }} className="font-bold">200 USDT</span>
          </div>
        </div>
        
        {/* DIVIDER */}
        <div className="mx-5 h-px mb-3" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)' }} />
        
        {/* HACK THE FUTURE */}
        <div className="px-5 text-center mb-3">
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className="text-2xl">🚀</span>
            <h4 className="text-[18px] font-bold" style={{ fontFamily: "'Orbitron', sans-serif" }}>Hack the Future of EventFi</h4>
          </div>
          <p className="text-[12px] text-white/50">Build real products · Ship on-chain · <span className="font-bold text-white">Scale across chains</span></p>
        </div>
        
        {/* FOOTER */}
        <div className="mt-auto px-3 pb-2">
          <div className="rounded-xl px-4 py-3 flex items-center justify-between" style={{ background: 'linear-gradient(180deg, #4a6b1e 0%, #6b9e24 40%, #5a8520 100%)' }}>
            <div>
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="text-lg">🎁</span>
                <span className="font-bold text-[12px]" style={{ color: '#1a2e0a' }}>On-Site Check-In Bonus</span>
              </div>
              <p style={{ color: '#1a2e0a' }} className="text-[10px]">Scan QR → <span className="font-black text-[18px]">Get 30 FCC</span></p>
              <p className="text-[8px]" style={{ color: 'rgba(26,46,10,0.5)' }}>Limited to 200 attendees</p>
            </div>
            <div className="w-14 h-14 bg-white rounded-lg p-1">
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
