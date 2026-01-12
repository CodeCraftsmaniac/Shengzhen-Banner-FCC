import shenzhenBg from "@/assets/shenzhen-cityscape.png";

// Chain logos as simple components
const EthereumIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
    <path d="M11.944 17.97L4.58 13.62 11.943 24l7.37-10.38-7.372 4.35h.003zM12.056 0L4.69 12.223l7.365 4.354 7.365-4.35L12.056 0z"/>
  </svg>
);

const BSCIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
    <path d="M12 0L5.172 6.828 7.828 9.484 12 5.312l4.172 4.172 2.656-2.656L12 0zM2.828 9.172L0 12l2.828 2.828L5.656 12 2.828 9.172zM21.172 9.172L18.344 12l2.828 2.828L24 12l-2.828-2.828zM12 18.688l-4.172-4.172-2.656 2.656L12 24l6.828-6.828-2.656-2.656L12 18.688zM12 8.484L8.484 12 12 15.516 15.516 12 12 8.484z"/>
  </svg>
);

const HackathonBanner = () => {
  return (
    <div 
      className="relative w-full overflow-hidden text-white"
      style={{ 
        aspectRatio: '80 / 200',
        maxWidth: '400px',
        fontFamily: "'Inter', 'Segoe UI', sans-serif"
      }}
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-[#0a0f0a]" />
      
      {/* Cityscape background - positioned in middle section */}
      <div 
        className="absolute left-0 right-0 opacity-70"
        style={{
          top: '12%',
          height: '35%',
          backgroundImage: `url(${shenzhenBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 20%',
        }}
      />
      
      {/* Dark gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f0a] via-transparent to-[#0a0f0a]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f0a]/90 via-[#0a0f0a]/30 to-[#0a0f0a]/95" />
      
      {/* Content */}
      <div className="relative z-10 h-full flex flex-col px-5 py-6">
        
        {/* Header: Fishcake × AIWEB3 */}
        <div className="flex items-center justify-center gap-4 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#ff6b9d] flex items-center justify-center text-sm">🐙</div>
            <span className="font-semibold text-lg tracking-wide">Fishcake</span>
          </div>
          <span className="text-white/50 text-xl">×</span>
          <div className="flex items-center gap-1.5">
            <div className="w-6 h-6 rounded bg-white/10 border border-white/30 flex items-center justify-center text-[10px] font-bold">Ai</div>
            <span className="font-semibold text-lg tracking-wide">AIWEB3</span>
          </div>
        </div>
        
        {/* Main Title */}
        <div className="text-center mb-3">
          <h1 className="text-xl font-bold mb-1.5">
            <span className="text-white">AI</span>
            <span className="text-white/50 mx-1.5">×</span>
            <span className="text-[#a3e635]" style={{ textShadow: '0 0 20px rgba(163, 230, 53, 0.5)' }}>Web3</span>
            <span className="text-white ml-1.5">EventFi Builders</span>
          </h1>
          <p className="text-white/60 text-xs leading-relaxed">
            Building the next generation of<br />
            <span className="text-[#a3e635]">Multi-Chain EventFi Infrastructure</span> & Web3 UX
          </p>
        </div>
        
        {/* Hero Section */}
        <div className="text-center py-6 mb-2">
          <h2 
            className="text-2xl font-bold leading-tight mb-1"
            style={{ 
              fontFamily: "'Orbitron', 'Inter', sans-serif",
              textShadow: '0 0 30px rgba(255,255,255,0.3)'
            }}
          >
            From <span className="text-[#a3e635]" style={{ textShadow: '0 0 25px rgba(163, 230, 53, 0.6)' }}>UI</span> to <span className="text-[#a3e635]" style={{ textShadow: '0 0 25px rgba(163, 230, 53, 0.6)' }}>Multi-Chain</span>
          </h2>
          <h3 
            className="text-lg text-white/70"
            style={{ fontFamily: "'Orbitron', 'Inter', sans-serif" }}
          >
            Build EventFi End-to-End
          </h3>
        </div>
        
        {/* Track 1: Multi-Chain EventFi */}
        <div className="mb-5">
          <div className="flex items-center gap-2.5 mb-2.5">
            <span className="text-xl">🔗</span>
            <div>
              <h4 className="text-white font-semibold text-sm">Multi-Chain</h4>
              <p className="text-[#a3e635] text-xs font-medium">EventFi Innovation Track</p>
            </div>
          </div>
          
          <ul className="space-y-1 mb-2.5 text-[11px] text-white/80">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#a3e635] mt-1 flex-shrink-0" style={{ boxShadow: '0 0 6px #a3e635' }} />
              Build multi-chain EventFi infrastructure
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#a3e635] mt-1 flex-shrink-0" style={{ boxShadow: '0 0 6px #a3e635' }} />
              One-click wallet onboarding (EVM)
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#a3e635] mt-1 flex-shrink-0" style={{ boxShadow: '0 0 6px #a3e635' }} />
              USDT / USDC based on-chain events
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#a3e635] mt-1 flex-shrink-0" style={{ boxShadow: '0 0 6px #a3e635' }} />
              Cross-chain ready architecture for FCC
            </li>
          </ul>
          
          {/* Chain badges */}
          <div className="flex flex-wrap gap-1.5 mb-2.5">
            <div className="flex items-center gap-1 px-2 py-0.5 bg-white/10 rounded text-[10px]">
              <span className="text-[#627eea]">◆</span> Ethereum
            </div>
            <div className="flex items-center gap-1 px-2 py-0.5 bg-white/10 rounded text-[10px]">
              <span className="text-[#f3ba2f]">◇</span> BSC
            </div>
            <div className="flex items-center gap-1 px-2 py-0.5 bg-white/10 rounded text-[10px]">
              <span className="text-[#ff0420] font-bold text-[8px]">OP</span> Base
            </div>
            <div className="flex items-center gap-1 px-2 py-0.5 bg-white/10 rounded text-[10px]">
              <span className="text-[#28a0f0]">◎</span> Arbitrum
            </div>
            <div className="flex items-center gap-1 px-2 py-0.5 bg-white/10 rounded text-[10px]">
              <span>🔗</span> Dapplink
            </div>
          </div>
          
          {/* Prize */}
          <div 
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs"
            style={{ 
              background: 'linear-gradient(135deg, rgba(163, 230, 53, 0.2), rgba(34, 197, 94, 0.15))',
              border: '1px solid rgba(163, 230, 53, 0.4)'
            }}
          >
            <span>🏆</span>
            <span className="text-white/70">Prize Pool:</span>
            <span className="text-[#a3e635] font-bold">1500 USDT</span>
          </div>
        </div>
        
        {/* Divider */}
        <div className="w-full h-px mb-5" style={{ background: 'linear-gradient(90deg, transparent, rgba(163, 230, 53, 0.3), transparent)' }} />
        
        {/* Track 2: Web UI/UX */}
        <div className="mb-5">
          <div className="flex items-center gap-2.5 mb-2.5">
            <span className="text-xl">🎨</span>
            <div>
              <h4 className="text-white font-semibold text-sm">Web UI / UX</h4>
              <p className="text-[#f472b6] text-xs font-medium">Design Track</p>
            </div>
          </div>
          
          <ul className="space-y-1 mb-2.5 text-[11px] text-white/80">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#a3e635] mt-1 flex-shrink-0" style={{ boxShadow: '0 0 6px #a3e635' }} />
              Design the face of Web3 EventFi
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#a3e635] mt-1 flex-shrink-0" style={{ boxShadow: '0 0 6px #a3e635' }} />
              Improve fishcake.org & <span className="font-semibold text-white">fishcake.io</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#a3e635] mt-1 flex-shrink-0" style={{ boxShadow: '0 0 6px #a3e635' }} />
              Mobile + desktop responsive UX
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#a3e635] mt-1 flex-shrink-0" style={{ boxShadow: '0 0 6px #a3e635' }} />
              Token / NFT / Event interaction design
            </li>
          </ul>
          
          {/* Prize */}
          <div 
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs"
            style={{ 
              background: 'linear-gradient(135deg, rgba(244, 114, 182, 0.2), rgba(168, 85, 247, 0.15))',
              border: '1px solid rgba(244, 114, 182, 0.4)'
            }}
          >
            <span>🎁</span>
            <span className="text-white/70">Prize Pool:</span>
            <span className="text-[#f472b6] font-bold">200 USDT</span>
          </div>
        </div>
        
        {/* Divider */}
        <div className="w-full h-px mb-5" style={{ background: 'linear-gradient(90deg, transparent, rgba(163, 230, 53, 0.3), transparent)' }} />
        
        {/* Hack the Future */}
        <div className="text-center mb-5">
          <div className="flex items-center justify-center gap-2 mb-1.5">
            <span className="text-xl">🚀</span>
            <h4 
              className="text-lg font-bold text-white"
              style={{ fontFamily: "'Orbitron', 'Inter', sans-serif" }}
            >
              Hack the Future of EventFi
            </h4>
          </div>
          <p className="text-white/60 text-xs">
            Build real products · Ship on-chain · <span className="font-semibold text-white">Scale across chains</span>
          </p>
        </div>
        
        {/* Footer - On-Site Bonus */}
        <div className="mt-auto">
          <div 
            className="rounded-lg p-4 flex items-center justify-between"
            style={{ 
              background: 'linear-gradient(180deg, #3d5c1f 0%, #65a30d 50%, #4d7c0f 100%)'
            }}
          >
            <div>
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="text-base">🎁</span>
                <span className="text-[#0a0f0a] font-bold text-xs">On-Site Check-In Bonus</span>
              </div>
              <p className="text-[#0a0f0a] text-[10px]">
                Scan QR → <span className="font-bold text-base">Get 30 FCC</span>
              </p>
              <p className="text-[#0a0f0a]/70 text-[9px]">Limited to 200 attendees</p>
            </div>
            
            {/* QR Code */}
            <div className="w-14 h-14 bg-white rounded p-1">
              <svg viewBox="0 0 21 21" className="w-full h-full">
                <rect fill="white" width="21" height="21"/>
                <path d="M0 0h7v7H0zM14 0h7v7h-7zM0 14h7v7H0zM2 2h3v3H2zM16 2h3v3h-3zM2 16h3v3H2zM8 0h1v2H8zM10 0h1v1h-1zM12 0h1v2h-1zM8 3h1v1H8zM10 3h2v1h-2zM8 5h3v1H8zM12 5h1v1h-1zM0 8h2v1H0zM3 8h2v1H3zM6 8h1v1H6zM8 8h2v1H8zM11 8h1v1h-1zM13 8h1v1h-1zM15 8h1v1h-1zM17 8h2v1h-2zM20 8h1v1h-1zM0 10h1v1H0zM2 10h1v1H2zM4 10h2v1H4zM8 10h1v2H8zM10 10h1v1h-1zM12 10h3v1h-3zM16 10h1v1h-1zM18 10h3v1h-3zM0 12h1v1H0zM3 12h3v1H3zM10 12h1v1h-1zM12 12h1v1h-1zM14 12h3v1h-3zM18 12h1v1h-1zM20 12h1v1h-1zM8 14h1v1H8zM10 14h2v1h-2zM14 14h1v1h-1zM16 14h2v1h-2zM19 14h2v1h-2zM8 16h2v1H8zM11 16h1v1h-1zM14 16h1v2h-1zM16 16h1v1h-1zM18 16h1v3h-1zM20 16h1v1h-1zM8 18h2v1H8zM11 18h2v1h-2zM16 18h1v1h-1zM20 18h1v1h-1zM8 20h1v1H8zM10 20h4v1h-4zM15 20h2v1h-2zM19 20h2v1h-2z" fill="#0a0f0a"/>
              </svg>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default HackathonBanner;
