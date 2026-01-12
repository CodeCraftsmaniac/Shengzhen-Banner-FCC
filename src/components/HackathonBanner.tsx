import heroBg from "@/assets/shenzhen-hero.png";

const HackathonBanner = () => {
  // 200cm x 80cm = 2.5:1 aspect ratio
  // Using 1000px x 400px for web preview (scales for print at 300dpi)
  return (
    <div 
      className="relative overflow-hidden"
      style={{ 
        width: '1000px',
        height: '400px',
        fontFamily: "'Inter', -apple-system, sans-serif",
        background: '#080a08'
      }}
    >
      {/* CITYSCAPE BACKGROUND */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 60%',
          opacity: 0.7
        }}
      />
      {/* Left gradient */}
      <div className="absolute inset-y-0 left-0 w-1/3" style={{ background: 'linear-gradient(90deg, #080a08 30%, transparent)' }} />
      {/* Right gradient */}
      <div className="absolute inset-y-0 right-0 w-1/4" style={{ background: 'linear-gradient(270deg, #080a08 20%, transparent)' }} />
      {/* Bottom gradient */}
      <div className="absolute inset-x-0 bottom-0 h-20" style={{ background: 'linear-gradient(180deg, transparent, #080a08)' }} />
      
      {/* CONTENT */}
      <div className="relative z-10 h-full flex text-white p-5">
        
        {/* LEFT COLUMN - Branding & Hero */}
        <div className="flex flex-col justify-between w-[280px] pr-4">
          {/* Header */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center text-sm" style={{ background: '#ff6b9d' }}>🐙</div>
            <span className="font-semibold text-lg">Fishcake</span>
            <span className="text-white/30 text-lg">×</span>
            <div className="w-6 h-6 rounded flex items-center justify-center text-[9px] font-bold" style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.25)' }}>Ai</div>
            <span className="font-semibold text-lg">AIWEB3</span>
          </div>
          
          {/* Title */}
          <div>
            <h1 className="text-[17px] font-bold mb-0.5">
              AI<span className="text-white/30 mx-1">×</span><span style={{ color: '#a3e635' }}>Web3</span> EventFi Builders
            </h1>
            <p className="text-white/50 text-[11px]">Building the next generation of</p>
            <p className="text-[11px]"><span style={{ color: '#a3e635' }}>Multi-Chain EventFi Infrastructure</span><span className="text-white/50"> & Web3 UX</span></p>
          </div>
          
          {/* Hero Text */}
          <div>
            <h2 className="text-[22px] font-bold leading-tight" style={{ fontFamily: "'Orbitron', sans-serif" }}>
              From <span style={{ color: '#a3e635' }}>UI</span> to <span style={{ color: '#a3e635' }}>Multi-Chain</span>
            </h2>
            <h3 className="text-[13px] text-white/40" style={{ fontFamily: "'Orbitron', sans-serif" }}>Build EventFi End-to-End</h3>
          </div>
        </div>
        
        {/* CENTER COLUMN - Tracks */}
        <div className="flex-1 flex gap-4 px-4 border-l border-r border-white/10">
          
          {/* Track 1 */}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xl">🔗</span>
              <div>
                <h4 className="text-white font-bold text-[13px] leading-tight">Multi-Chain</h4>
                <p className="text-[12px] font-medium" style={{ color: '#a3e635' }}>EventFi Innovation Track</p>
              </div>
            </div>
            <ul className="space-y-0 mb-1.5 text-[10px] text-white/70">
              {['Build multi-chain EventFi infrastructure', 'One-click wallet onboarding (EVM)', 'USDT / USDC based on-chain events', 'Cross-chain ready architecture for FCC'].map((t, i) => (
                <li key={i} className="flex items-start gap-1.5"><span className="w-1 h-1 rounded-full mt-[5px]" style={{ background: '#c9a227' }} />{t}</li>
              ))}
            </ul>
            <div className="flex items-center gap-1.5 mb-1.5 text-[9px] text-white/60 flex-wrap">
              <span><span style={{ color: '#627eea' }}>◆</span> Ethereum</span>
              <span><span style={{ color: '#f3ba2f' }}>◇</span> BSC</span>
              <span><span className="px-0.5 rounded text-[7px] font-bold" style={{ background: '#ff0420' }}>OP</span> Base</span>
              <span><span style={{ color: '#96bedc' }}>◎</span> Arbitrum</span>
              <span>🔗Dapplink</span>
            </div>
            <div className="flex items-center gap-1 text-[10px]">
              <span>🏆</span><span style={{ color: '#c9a227' }}>Prize:</span><span style={{ color: '#a3e635' }} className="font-bold">1500 USDT</span>
            </div>
          </div>
          
          {/* Vertical Divider */}
          <div className="w-px" style={{ background: 'linear-gradient(180deg, transparent, rgba(255,255,255,0.15), transparent)' }} />
          
          {/* Track 2 */}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xl">🎨</span>
              <div>
                <h4 className="text-white font-bold text-[13px] leading-tight">Web UI / UX</h4>
                <p className="text-[12px] font-medium" style={{ color: '#ec4899' }}>Design Track</p>
              </div>
            </div>
            <ul className="space-y-0 mb-1.5 text-[10px] text-white/70">
              <li className="flex items-start gap-1.5"><span className="w-1 h-1 rounded-full mt-[5px]" style={{ background: '#c9a227' }} />Design the face of Web3 EventFi</li>
              <li className="flex items-start gap-1.5"><span className="w-1 h-1 rounded-full mt-[5px]" style={{ background: '#c9a227' }} />Improve fishcake.org & fishcake.io</li>
              <li className="flex items-start gap-1.5"><span className="w-1 h-1 rounded-full mt-[5px]" style={{ background: '#c9a227' }} />Mobile + desktop responsive UX</li>
              <li className="flex items-start gap-1.5"><span className="w-1 h-1 rounded-full mt-[5px]" style={{ background: '#c9a227' }} />Token / NFT / Event interaction</li>
            </ul>
            <div className="flex items-center gap-1 text-[10px]">
              <span>🎁</span><span style={{ color: '#ec4899' }}>Prize:</span><span style={{ color: '#ec4899' }} className="font-bold">200 USDT</span>
            </div>
          </div>
        </div>
        
        {/* RIGHT COLUMN - CTA & QR */}
        <div className="flex flex-col justify-between items-end w-[200px] pl-4">
          {/* AI Tag */}
          <div className="text-[11px]" style={{ color: '#a3e635', opacity: 0.6 }}>AI~</div>
          
          {/* Hack the Future */}
          <div className="text-right">
            <div className="flex items-center justify-end gap-1.5 mb-1">
              <span className="text-lg">🚀</span>
              <h4 className="text-[14px] font-bold" style={{ fontFamily: "'Orbitron', sans-serif" }}>Hack the Future</h4>
            </div>
            <p className="text-[10px] text-white/50">Build real products · Ship on-chain</p>
            <p className="text-[10px] font-bold text-white">Scale across chains</p>
          </div>
          
          {/* QR Footer */}
          <div 
            className="rounded-lg px-3 py-2 flex items-center gap-3"
            style={{ background: 'linear-gradient(180deg, #4a6b1e 0%, #6b9e24 50%, #5a8520 100%)' }}
          >
            <div>
              <div className="flex items-center gap-1 mb-0.5">
                <span className="text-sm">🎁</span>
                <span className="font-bold text-[9px]" style={{ color: '#1a2e0a' }}>Check-In Bonus</span>
              </div>
              <p style={{ color: '#1a2e0a' }} className="text-[8px]">Scan → <span className="font-black text-[14px]">Get 30 FCC</span></p>
              <p className="text-[7px]" style={{ color: 'rgba(26,46,10,0.5)' }}>Limited 200 attendees</p>
            </div>
            <div className="w-12 h-12 bg-white rounded p-0.5 flex-shrink-0">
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
