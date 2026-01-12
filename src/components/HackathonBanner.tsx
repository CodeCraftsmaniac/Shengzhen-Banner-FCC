import shenzhenBg from "@/assets/shenzhen-cityscape.png";

const HackathonBanner = () => {
  return (
    <div 
      className="relative w-full overflow-hidden text-white"
      style={{ 
        width: '400px',
        height: '1000px',
        fontFamily: "'Inter', -apple-system, sans-serif",
        background: '#080c08'
      }}
    >
      {/* Cityscape background - hero area */}
      <div 
        className="absolute left-0 right-0"
        style={{
          top: '150px',
          height: '300px',
          backgroundImage: `url(${shenzhenBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 25%',
          opacity: 0.7
        }}
      />
      
      {/* Top gradient fade */}
      <div 
        className="absolute left-0 right-0"
        style={{
          top: '150px',
          height: '300px',
          background: 'linear-gradient(180deg, #080c08 0%, transparent 25%, transparent 55%, #080c08 100%)'
        }}
      />
      
      {/* Content */}
      <div className="relative z-10 h-full flex flex-col px-5">
        
        {/* ===== HEADER: Fishcake × AIWEB3 ===== */}
        <div className="flex items-center justify-center gap-4 pt-5 pb-3">
          <div className="flex items-center gap-2">
            <div 
              className="w-8 h-8 rounded-lg flex items-center justify-center text-base"
              style={{ background: '#ff6b9d' }}
            >
              🐙
            </div>
            <span className="font-semibold text-xl">Fishcake</span>
          </div>
          <span className="text-white/40 text-2xl font-light">×</span>
          <div className="flex items-center gap-2">
            <div 
              className="w-7 h-7 rounded-md flex items-center justify-center text-xs font-bold"
              style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.3)' }}
            >
              Ai
            </div>
            <span className="font-semibold text-xl">AIWEB3</span>
          </div>
        </div>
        
        {/* ===== TITLE ===== */}
        <div className="text-left mb-2">
          <h1 className="text-[21px] font-bold mb-1">
            <span className="text-white">AI</span>
            <span className="text-white/40 mx-1.5">×</span>
            <span style={{ color: '#a3e635' }}>Web3</span>
            <span className="text-white"> EventFi Builders</span>
          </h1>
          <p className="text-white/55 text-[13px]">Building the next generation of</p>
          <p className="text-[13px]">
            <span style={{ color: '#a3e635' }}>Multi-Chain EventFi Infrastructure</span>
            <span className="text-white/55"> & Web3 UX</span>
          </p>
        </div>
        
        {/* ===== HERO ===== */}
        <div className="relative pt-4 pb-2">
          <div className="absolute right-0 top-4 text-sm" style={{ color: '#a3e635', opacity: 0.7 }}>
            AI<span>~</span>
          </div>
          <h2 
            className="text-[28px] font-bold leading-snug"
            style={{ fontFamily: "'Orbitron', sans-serif", textShadow: '0 0 30px rgba(255,255,255,0.15)' }}
          >
            From <span style={{ color: '#a3e635', textShadow: '0 0 25px rgba(163,230,53,0.4)' }}>UI</span> to <span style={{ color: '#a3e635', textShadow: '0 0 25px rgba(163,230,53,0.4)' }}>Multi-Chain</span>
          </h2>
          <h3 
            className="text-[18px] text-white/45"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            Build EventFi End-to-End
          </h3>
        </div>
        
        {/* Cityscape space */}
        <div className="h-32" />
        
        {/* ===== TRACK 1 ===== */}
        <div className="mb-4">
          <div className="flex items-center gap-2.5 mb-2">
            <span className="text-[22px]">🔗</span>
            <div>
              <h4 className="text-white font-bold text-[17px] leading-tight">Multi-Chain</h4>
              <p style={{ color: '#a3e635' }} className="text-[15px] font-medium">EventFi Innovation Track</p>
            </div>
          </div>
          
          <ul className="space-y-1 mb-2.5 text-[13.5px] text-white/70">
            <li className="flex items-start gap-2">
              <span className="w-[6px] h-[6px] rounded-full mt-[7px] flex-shrink-0" style={{ background: '#c9a227' }} />
              Build multi-chain EventFi infrastructure
            </li>
            <li className="flex items-start gap-2">
              <span className="w-[6px] h-[6px] rounded-full mt-[7px] flex-shrink-0" style={{ background: '#c9a227' }} />
              One-click wallet onboarding (EVM)
            </li>
            <li className="flex items-start gap-2">
              <span className="w-[6px] h-[6px] rounded-full mt-[7px] flex-shrink-0" style={{ background: '#c9a227' }} />
              USDT / USDC based on-chain events
            </li>
            <li className="flex items-start gap-2">
              <span className="w-[6px] h-[6px] rounded-full mt-[7px] flex-shrink-0" style={{ background: '#c9a227' }} />
              Cross-chain ready architecture for FCC
            </li>
          </ul>
          
          {/* Chain badges */}
          <div className="flex items-center gap-2.5 mb-2.5 text-[12px] text-white/75 flex-wrap">
            <span className="flex items-center gap-0.5"><span style={{ color: '#627eea' }}>◆</span> Ethereum</span>
            <span className="flex items-center gap-0.5"><span style={{ color: '#f3ba2f' }}>◇</span> BSC</span>
            <span className="flex items-center gap-0.5"><span className="px-1 py-0.5 rounded text-[8px] font-bold" style={{ background: '#ff0420' }}>OP</span> Base</span>
            <span className="flex items-center gap-0.5"><span style={{ color: '#96bedc' }}>◎</span> Arbitrum</span>
            <span className="flex items-center gap-0.5">🔗Dapplink</span>
          </div>
          
          <div className="flex items-center gap-1.5 text-[13px]">
            <span>🏆</span>
            <span style={{ color: '#c9a227' }}>Prize Pool:</span>
            <span style={{ color: '#a3e635' }} className="font-bold">1500 USDT</span>
          </div>
        </div>
        
        {/* Divider */}
        <div className="w-full h-px mb-4" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)' }} />
        
        {/* ===== TRACK 2 ===== */}
        <div className="mb-4">
          <div className="flex items-center gap-2.5 mb-2">
            <span className="text-[22px]">🎨</span>
            <div>
              <h4 className="text-white font-bold text-[17px] leading-tight">Web UI / UX</h4>
              <p style={{ color: '#f472b6' }} className="text-[15px] font-medium">Design Track</p>
            </div>
          </div>
          
          <ul className="space-y-1 mb-2.5 text-[13.5px] text-white/70">
            <li className="flex items-start gap-2">
              <span className="w-[6px] h-[6px] rounded-full mt-[7px] flex-shrink-0" style={{ background: '#c9a227' }} />
              Design the face of Web3 EventFi
            </li>
            <li className="flex items-start gap-2">
              <span className="w-[6px] h-[6px] rounded-full mt-[7px] flex-shrink-0" style={{ background: '#c9a227' }} />
              <span>Improve fishcake.org & <span className="font-bold text-white">fishcake.io</span></span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-[6px] h-[6px] rounded-full mt-[7px] flex-shrink-0" style={{ background: '#c9a227' }} />
              Mobile + desktop responsive UX
            </li>
            <li className="flex items-start gap-2">
              <span className="w-[6px] h-[6px] rounded-full mt-[7px] flex-shrink-0" style={{ background: '#c9a227' }} />
              Token / NFT / Event interaction design
            </li>
          </ul>
          
          <div className="flex items-center gap-1.5 text-[13px]">
            <span>🎁</span>
            <span style={{ color: '#f472b6' }}>Prize Pool:</span>
            <span style={{ color: '#f472b6' }} className="font-bold">200 USDT</span>
          </div>
        </div>
        
        {/* Divider */}
        <div className="w-full h-px mb-4" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)' }} />
        
        {/* ===== HACK THE FUTURE ===== */}
        <div className="text-center mb-4">
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className="text-[22px]">🚀</span>
            <h4 className="text-[19px] font-bold" style={{ fontFamily: "'Orbitron', sans-serif" }}>
              Hack the Future of EventFi
            </h4>
          </div>
          <p className="text-white/55 text-[13px]">
            Build real products · Ship on-chain · <span className="font-semibold text-white">Scale across chains</span>
          </p>
        </div>
        
        {/* ===== FOOTER ===== */}
        <div className="mt-auto">
          <div 
            className="rounded-t-lg px-4 py-3 flex items-center justify-between"
            style={{ background: 'linear-gradient(180deg, #3f5c1e 0%, #5a8a1a 35%, #4a7516 100%)' }}
          >
            <div>
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="text-base">🎁</span>
                <span className="font-bold text-[13px]" style={{ color: '#1a2e0a' }}>On-Site Check-In Bonus</span>
              </div>
              <p style={{ color: '#1a2e0a' }} className="text-[11px]">
                Scan QR → <span className="font-bold text-[17px]">Get 30 FCC</span>
              </p>
              <p className="text-[9px]" style={{ color: 'rgba(26,46,10,0.55)' }}>Limited to 200 attendees</p>
            </div>
            <div className="w-14 h-14 bg-white rounded p-0.5">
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
