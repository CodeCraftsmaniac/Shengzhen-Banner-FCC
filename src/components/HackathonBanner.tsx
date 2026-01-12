import cityBg from "@/assets/city-aurora.png";

const HackathonBanner = () => {
  return (
    <div 
      className="relative overflow-hidden text-white"
      style={{ 
        width: '420px',
        height: '1050px',
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        background: '#080a08'
      }}
    >
      {/* ===== CITYSCAPE BACKGROUND ===== */}
      <div 
        className="absolute inset-x-0"
        style={{
          top: '140px',
          height: '320px',
          backgroundImage: `url(${cityBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 30%',
          opacity: 0.85
        }}
      />
      
      {/* Gradient overlays for smooth blending */}
      <div 
        className="absolute inset-x-0"
        style={{
          top: '140px',
          height: '120px',
          background: 'linear-gradient(180deg, #080a08 0%, #080a08 20%, transparent 100%)'
        }}
      />
      <div 
        className="absolute inset-x-0"
        style={{
          top: '340px',
          height: '120px',
          background: 'linear-gradient(180deg, transparent 0%, #080a08 80%, #080a08 100%)'
        }}
      />
      
      {/* ===== CONTENT ===== */}
      <div className="relative z-10 h-full flex flex-col">
        
        {/* HEADER: Fishcake × AIWEB3 */}
        <div className="flex items-center justify-center gap-4 px-6 pt-4 pb-3">
          <div className="flex items-center gap-2.5">
            <div 
              className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
              style={{ background: 'linear-gradient(135deg, #ff6b9d 0%, #ff4f8b 100%)' }}
            >
              🐙
            </div>
            <span className="font-semibold text-[22px] tracking-tight">Fishcake</span>
          </div>
          <span className="text-white/30 text-2xl font-extralight mx-1">×</span>
          <div className="flex items-center gap-2">
            <div 
              className="w-8 h-8 rounded-lg flex items-center justify-center text-[11px] font-bold"
              style={{ 
                background: 'rgba(255,255,255,0.08)', 
                border: '1.5px solid rgba(255,255,255,0.2)'
              }}
            >
              Ai
            </div>
            <span className="font-semibold text-[22px] tracking-tight">AIWEB3</span>
          </div>
        </div>
        
        {/* TITLE SECTION */}
        <div className="px-6 mb-2">
          <h1 className="text-[23px] font-bold mb-1 tracking-tight">
            <span className="text-white">AI</span>
            <span className="text-white/30 mx-2">×</span>
            <span style={{ color: '#a3e635', textShadow: '0 0 25px rgba(163,230,53,0.35)' }}>Web3</span>
            <span className="text-white"> EventFi Builders</span>
          </h1>
          <p className="text-white/45 text-[14px]">Building the next generation of</p>
          <p className="text-[14px]">
            <span style={{ color: '#a3e635' }}>Multi-Chain EventFi Infrastructure</span>
            <span className="text-white/45"> & Web3 UX</span>
          </p>
        </div>
        
        {/* HERO SECTION */}
        <div className="relative px-6 pt-2 pb-3">
          <div className="absolute right-6 top-1 text-[14px]" style={{ color: '#a3e635', opacity: 0.55 }}>
            AI<span>~</span>
          </div>
          
          <h2 
            className="text-[30px] font-bold leading-[1.1] tracking-tight"
            style={{ fontFamily: "'Orbitron', sans-serif", textShadow: '0 4px 40px rgba(255,255,255,0.08)' }}
          >
            From <span style={{ color: '#a3e635', textShadow: '0 0 35px rgba(163,230,53,0.45)' }}>UI</span> to <span style={{ color: '#a3e635', textShadow: '0 0 35px rgba(163,230,53,0.45)' }}>Multi-Chain</span>
          </h2>
          <h3 className="text-[19px] text-white/35 tracking-tight" style={{ fontFamily: "'Orbitron', sans-serif" }}>
            Build EventFi End-to-End
          </h3>
        </div>
        
        {/* CITYSCAPE VIEWING AREA */}
        <div className="h-[160px]" />
        
        {/* ===== TRACK 1: Multi-Chain ===== */}
        <div className="px-6 mb-4">
          <div className="flex items-center gap-3 mb-2.5">
            <span className="text-[26px]">🔗</span>
            <div>
              <h4 className="text-white font-bold text-[19px] leading-tight">Multi-Chain</h4>
              <p className="text-[16px] font-semibold" style={{ color: '#a3e635' }}>EventFi Innovation Track</p>
            </div>
          </div>
          
          <ul className="space-y-1.5 mb-3 text-[14.5px] text-white/70 leading-snug">
            <li className="flex items-start gap-2.5">
              <span className="w-[7px] h-[7px] rounded-full mt-[7px] flex-shrink-0" style={{ background: '#d4a853' }} />
              Build multi-chain EventFi infrastructure
            </li>
            <li className="flex items-start gap-2.5">
              <span className="w-[7px] h-[7px] rounded-full mt-[7px] flex-shrink-0" style={{ background: '#d4a853' }} />
              One-click wallet onboarding (EVM)
            </li>
            <li className="flex items-start gap-2.5">
              <span className="w-[7px] h-[7px] rounded-full mt-[7px] flex-shrink-0" style={{ background: '#d4a853' }} />
              USDT / USDC based on-chain events
            </li>
            <li className="flex items-start gap-2.5">
              <span className="w-[7px] h-[7px] rounded-full mt-[7px] flex-shrink-0" style={{ background: '#d4a853' }} />
              Cross-chain ready architecture for FCC
            </li>
          </ul>
          
          {/* Chain Badges */}
          <div className="flex items-center flex-wrap gap-x-3 gap-y-1 mb-3 text-[13px] text-white/65">
            <span className="flex items-center gap-1"><span style={{ color: '#627eea' }}>◆</span> Ethereum</span>
            <span className="flex items-center gap-1"><span style={{ color: '#f3ba2f' }}>◇</span> BSC</span>
            <span className="flex items-center gap-1">
              <span className="px-1.5 py-0.5 rounded text-[9px] font-bold" style={{ background: '#ff0420' }}>OP</span> Base
            </span>
            <span className="flex items-center gap-1"><span style={{ color: '#96bedc' }}>◎</span> Arbitrum</span>
            <span className="flex items-center gap-1">🔗Dapplink</span>
          </div>
          
          <div className="flex items-center gap-2 text-[14px]">
            <span className="text-lg">🏆</span>
            <span style={{ color: '#d4a853' }}>Prize Pool:</span>
            <span style={{ color: '#a3e635' }} className="font-bold text-[15px]">1500 USDT</span>
          </div>
        </div>
        
        {/* DIVIDER */}
        <div className="mx-6 h-px mb-4" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1) 15%, rgba(255,255,255,0.1) 85%, transparent)' }} />
        
        {/* ===== TRACK 2: Web UI/UX ===== */}
        <div className="px-6 mb-4">
          <div className="flex items-center gap-3 mb-2.5">
            <span className="text-[26px]">🎨</span>
            <div>
              <h4 className="text-white font-bold text-[19px] leading-tight">Web UI / UX</h4>
              <p className="text-[16px] font-semibold" style={{ color: '#ec4899' }}>Design Track</p>
            </div>
          </div>
          
          <ul className="space-y-1.5 mb-3 text-[14.5px] text-white/70 leading-snug">
            <li className="flex items-start gap-2.5">
              <span className="w-[7px] h-[7px] rounded-full mt-[7px] flex-shrink-0" style={{ background: '#d4a853' }} />
              Design the face of Web3 EventFi
            </li>
            <li className="flex items-start gap-2.5">
              <span className="w-[7px] h-[7px] rounded-full mt-[7px] flex-shrink-0" style={{ background: '#d4a853' }} />
              <span>Improve fishcake.org & <strong className="text-white font-bold">fishcake.io</strong></span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="w-[7px] h-[7px] rounded-full mt-[7px] flex-shrink-0" style={{ background: '#d4a853' }} />
              Mobile + desktop responsive UX
            </li>
            <li className="flex items-start gap-2.5">
              <span className="w-[7px] h-[7px] rounded-full mt-[7px] flex-shrink-0" style={{ background: '#d4a853' }} />
              Token / NFT / Event interaction design
            </li>
          </ul>
          
          <div className="flex items-center gap-2 text-[14px]">
            <span className="text-lg">🎁</span>
            <span style={{ color: '#ec4899' }}>Prize Pool:</span>
            <span style={{ color: '#ec4899' }} className="font-bold text-[15px]">200 USDT</span>
          </div>
        </div>
        
        {/* DIVIDER */}
        <div className="mx-6 h-px mb-4" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1) 15%, rgba(255,255,255,0.1) 85%, transparent)' }} />
        
        {/* ===== HACK THE FUTURE ===== */}
        <div className="px-6 text-center mb-4">
          <div className="flex items-center justify-center gap-2.5 mb-1.5">
            <span className="text-[26px]">🚀</span>
            <h4 className="text-[21px] font-bold text-white" style={{ fontFamily: "'Orbitron', sans-serif" }}>
              Hack the Future of EventFi
            </h4>
          </div>
          <p className="text-[14px] text-white/50">
            Build real products · Ship on-chain · <span className="font-bold text-white">Scale across chains</span>
          </p>
        </div>
        
        {/* ===== FOOTER ===== */}
        <div className="mt-auto px-4 pb-3">
          <div 
            className="rounded-2xl px-5 py-4 flex items-center justify-between"
            style={{ 
              background: 'linear-gradient(180deg, #3f5a1a 0%, #5f9020 30%, #6ba025 50%, #5a8520 70%, #4a7018 100%)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.15), 0 -4px 20px rgba(107,160,37,0.2)'
            }}
          >
            <div className="flex-1 pr-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xl">🎁</span>
                <span className="font-bold text-[14px]" style={{ color: '#1a2e0a' }}>
                  On-Site Check-In Bonus
                </span>
              </div>
              <p style={{ color: '#1a2e0a' }} className="text-[12px] mb-0.5">
                Scan QR → <span className="font-black text-[22px] leading-none align-middle">Get 30 FCC</span>
              </p>
              <p className="text-[10px]" style={{ color: 'rgba(26,46,10,0.45)' }}>
                Limited to 200 attendees
              </p>
            </div>
            
            <div className="w-[68px] h-[68px] bg-white rounded-xl p-1.5 flex-shrink-0" style={{ boxShadow: '0 3px 10px rgba(0,0,0,0.12)' }}>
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
