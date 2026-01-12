import heroBg from "@/assets/shenzhen-hero.png";
import fishcakeLogo from "@/assets/fishcake-logo.png";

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
        background: 'linear-gradient(180deg, #1a0a20 0%, #0d1a0d 20%, #0a1510 40%, #0d1a0d 60%, #1a0a20 80%, #200a15 100%)'
      }}
    >
      {/* Vibrant gradient overlay */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(255,180,50,0.15) 0%, transparent 50%), radial-gradient(ellipse at 20% 30%, rgba(236,72,153,0.12) 0%, transparent 40%), radial-gradient(ellipse at 80% 70%, rgba(163,230,53,0.12) 0%, transparent 40%)',
        }}
      />
      
      {/* CITYSCAPE BACKGROUND - positioned in middle */}
      <div 
        className="absolute left-0 right-0"
        style={{
          top: '240px',
          height: '350px',
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 70%',
          opacity: 0.9
        }}
      />
      {/* Top gradient fade */}
      <div className="absolute left-0 right-0 top-0" style={{ height: '320px', background: 'linear-gradient(180deg, #1a0a20 40%, transparent)' }} />
      {/* Bottom gradient fade */}
      <div className="absolute left-0 right-0" style={{ top: '450px', height: '200px', background: 'linear-gradient(0deg, #0d1a0d 50%, transparent)' }} />
      
      {/* Decorative glow elements */}
      <div className="absolute" style={{ top: '50px', left: '20px', width: '120px', height: '120px', background: 'radial-gradient(circle, rgba(255,180,50,0.25) 0%, transparent 70%)', filter: 'blur(30px)' }} />
      <div className="absolute" style={{ top: '100px', right: '30px', width: '100px', height: '100px', background: 'radial-gradient(circle, rgba(236,72,153,0.3) 0%, transparent 70%)', filter: 'blur(25px)' }} />
      <div className="absolute" style={{ bottom: '400px', left: '50%', transform: 'translateX(-50%)', width: '200px', height: '100px', background: 'radial-gradient(circle, rgba(163,230,53,0.2) 0%, transparent 70%)', filter: 'blur(40px)' }} />
      
      {/* CONTENT */}
      <div className="relative z-10 h-full flex flex-col text-white p-8">
        
        {/* HEADER */}
        <div className="flex items-center justify-center gap-3 mb-5">
          <img src={fishcakeLogo} alt="Fishcake" className="w-12 h-12" />
          <span className="font-black text-2xl" style={{ color: '#FFB432' }}>Fishcake</span>
          <span style={{ color: '#ec4899' }} className="text-2xl font-light">×</span>
          <div 
            className="w-9 h-9 rounded-lg flex items-center justify-center text-sm font-black"
            style={{ 
              background: 'linear-gradient(135deg, #a3e635 0%, #22c55e 100%)',
              color: '#0a1510',
              boxShadow: '0 0 20px rgba(163,230,53,0.4)'
            }}
          >Ai</div>
          <span className="font-black text-2xl" style={{ color: '#a3e635' }}>AIWEB3</span>
        </div>
        
        {/* TITLE SECTION */}
        <div className="text-center mb-4">
          <h1 className="text-2xl font-black mb-2">
            <span style={{ color: '#FFB432' }}>AI</span>
            <span style={{ color: '#ec4899' }} className="mx-2">×</span>
            <span style={{ color: '#a3e635' }}>Web3</span>
            <span className="text-white"> EventFi Builders</span>
          </h1>
          <p className="text-white/60 text-sm">Building the next generation of</p>
          <p className="text-base font-semibold">
            <span style={{ color: '#a3e635' }}>Multi-Chain EventFi Infrastructure</span>
            <span className="text-white/60"> & Web3 UX</span>
          </p>
        </div>
        
        {/* HERO TEXT */}
        <div className="text-center mb-4">
          <h2 className="text-4xl font-black leading-tight mb-1" style={{ fontFamily: "'Orbitron', sans-serif" }}>
            From <span style={{ color: '#FFB432', textShadow: '0 0 30px rgba(255,180,50,0.5)' }}>UI</span> to <span style={{ color: '#a3e635', textShadow: '0 0 30px rgba(163,230,53,0.5)' }}>Multi-Chain</span>
          </h2>
          <h3 className="text-xl" style={{ fontFamily: "'Orbitron', sans-serif", color: 'rgba(255,255,255,0.5)' }}>Build EventFi End-to-End</h3>
          <div className="text-right pr-4 -mt-4" style={{ color: '#ec4899', opacity: 0.6 }}>AI~</div>
        </div>
        
        {/* SPACER FOR CITYSCAPE */}
        <div style={{ height: '160px' }} />
        
        {/* TRACK 1 - Multi-Chain */}
        <div 
          className="mb-4 p-5 rounded-2xl"
          style={{ 
            background: 'linear-gradient(135deg, rgba(163,230,53,0.1) 0%, rgba(0,0,0,0.6) 50%, rgba(163,230,53,0.05) 100%)',
            border: '1px solid rgba(163,230,53,0.3)',
            boxShadow: '0 0 30px rgba(163,230,53,0.1), inset 0 1px 0 rgba(255,255,255,0.1)'
          }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div 
              className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
              style={{ 
                background: 'linear-gradient(135deg, #a3e635 0%, #22c55e 100%)',
                boxShadow: '0 0 20px rgba(163,230,53,0.4)'
              }}
            >🔗</div>
            <div>
              <h4 className="text-white font-black text-xl leading-tight">Multi-Chain EventFi</h4>
              <p className="text-lg font-bold" style={{ color: '#a3e635' }}>Innovation Track</p>
            </div>
          </div>
          <ul className="space-y-1.5 mb-4 text-sm text-white/80">
            {['Build multi-chain EventFi infrastructure', 'One-click wallet onboarding (EVM compatible)', 'USDT / USDC based on-chain events', 'Cross-chain ready architecture for FCC'].map((t, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="w-2 h-2 rounded-full mt-1.5" style={{ background: 'linear-gradient(135deg, #FFB432 0%, #f59e0b 100%)', boxShadow: '0 0 8px rgba(255,180,50,0.5)' }} />
                {t}
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3 mb-3 text-xs text-white/70 flex-wrap">
            <span><span style={{ color: '#627eea' }}>◆</span> Ethereum</span>
            <span><span style={{ color: '#f3ba2f' }}>◇</span> BSC</span>
            <span><span className="px-1.5 py-0.5 rounded text-[10px] font-bold" style={{ background: '#ff0420', color: 'white' }}>OP</span> Base</span>
            <span><span style={{ color: '#96bedc' }}>◎</span> Arbitrum</span>
            <span>🔗 Dapplink</span>
          </div>
          <div className="flex items-center gap-2 text-base">
            <span className="text-2xl">🏆</span>
            <span style={{ color: '#FFB432' }} className="font-semibold">Prize Pool:</span>
            <span style={{ color: '#a3e635', textShadow: '0 0 20px rgba(163,230,53,0.5)' }} className="font-black text-2xl">1500 USDT</span>
          </div>
        </div>
        
        {/* Horizontal Divider */}
        <div className="h-px mx-4 my-2" style={{ background: 'linear-gradient(90deg, transparent, rgba(236,72,153,0.4), rgba(255,180,50,0.4), transparent)' }} />
        
        {/* TRACK 2 - Design */}
        <div 
          className="mb-4 p-5 rounded-2xl"
          style={{ 
            background: 'linear-gradient(135deg, rgba(236,72,153,0.1) 0%, rgba(0,0,0,0.6) 50%, rgba(236,72,153,0.05) 100%)',
            border: '1px solid rgba(236,72,153,0.3)',
            boxShadow: '0 0 30px rgba(236,72,153,0.1), inset 0 1px 0 rgba(255,255,255,0.1)'
          }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div 
              className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
              style={{ 
                background: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
                boxShadow: '0 0 20px rgba(236,72,153,0.4)'
              }}
            >🎨</div>
            <div>
              <h4 className="text-white font-black text-xl leading-tight">Web UI / UX</h4>
              <p className="text-lg font-bold" style={{ color: '#ec4899' }}>Design Track</p>
            </div>
          </div>
          <ul className="space-y-1.5 mb-4 text-sm text-white/80">
            <li className="flex items-start gap-2"><span className="w-2 h-2 rounded-full mt-1.5" style={{ background: 'linear-gradient(135deg, #FFB432 0%, #f59e0b 100%)', boxShadow: '0 0 8px rgba(255,180,50,0.5)' }} />Design the face of Web3 EventFi</li>
            <li className="flex items-start gap-2"><span className="w-2 h-2 rounded-full mt-1.5" style={{ background: 'linear-gradient(135deg, #FFB432 0%, #f59e0b 100%)', boxShadow: '0 0 8px rgba(255,180,50,0.5)' }} />Improve fishcake.org & fishcake.io</li>
            <li className="flex items-start gap-2"><span className="w-2 h-2 rounded-full mt-1.5" style={{ background: 'linear-gradient(135deg, #FFB432 0%, #f59e0b 100%)', boxShadow: '0 0 8px rgba(255,180,50,0.5)' }} />Mobile + desktop responsive UX</li>
            <li className="flex items-start gap-2"><span className="w-2 h-2 rounded-full mt-1.5" style={{ background: 'linear-gradient(135deg, #FFB432 0%, #f59e0b 100%)', boxShadow: '0 0 8px rgba(255,180,50,0.5)' }} />Token / NFT / Event interaction flows</li>
          </ul>
          <div className="flex items-center gap-2 text-base">
            <span className="text-2xl">🎁</span>
            <span style={{ color: '#ec4899' }} className="font-semibold">Prize Pool:</span>
            <span style={{ color: '#ec4899', textShadow: '0 0 20px rgba(236,72,153,0.5)' }} className="font-black text-2xl">200 USDT</span>
          </div>
        </div>
        
        {/* HACK THE FUTURE */}
        <div className="text-center my-3">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-2xl">🚀</span>
            <h4 
              className="text-2xl font-black" 
              style={{ 
                fontFamily: "'Orbitron', sans-serif",
                background: 'linear-gradient(90deg, #FFB432, #ec4899, #a3e635)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}
            >Hack the Future of EventFi</h4>
          </div>
          <p className="text-sm text-white/60">Build real products · Ship on-chain · Scale across chains</p>
        </div>
        
        {/* FOOTER - QR Section */}
        <div className="mt-auto">
          <div 
            className="rounded-2xl p-5 flex items-center justify-between"
            style={{ 
              background: 'linear-gradient(135deg, #FFB432 0%, #f59e0b 30%, #a3e635 70%, #22c55e 100%)',
              boxShadow: '0 0 40px rgba(163,230,53,0.3), 0 0 60px rgba(255,180,50,0.2)'
            }}
          >
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-2xl">🎁</span>
                <span className="font-black text-lg" style={{ color: '#0a1510' }}>On-Site Check-In Bonus</span>
              </div>
              <p style={{ color: '#1a2e0a' }} className="text-sm font-medium">Scan to Register →</p>
              <p className="font-black text-3xl" style={{ color: '#0a1510' }}>Get 30 FCC</p>
              <p className="text-xs font-medium" style={{ color: 'rgba(10,21,16,0.7)' }}>Limited to first 200 attendees</p>
            </div>
            <div className="w-24 h-24 bg-white rounded-xl p-1.5 flex-shrink-0" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
              <svg viewBox="0 0 21 21" className="w-full h-full">
                <rect fill="white" width="21" height="21"/>
                <path d="M0 0h7v7H0zM14 0h7v7h-7zM0 14h7v7H0zM2 2h3v3H2zM16 2h3v3h-3zM2 16h3v3H2zM8 0h1v2H8zM10 0h1v1h-1zM12 0h1v2h-1zM8 3h1v1H8zM10 3h2v1h-2zM8 5h3v1H8zM12 5h1v1h-1zM0 8h2v1H0zM3 8h2v1H3zM6 8h1v1H6zM8 8h2v1H8zM11 8h1v1h-1zM13 8h1v1h-1zM15 8h1v1h-1zM17 8h2v1h-2zM20 8h1v1h-1zM0 10h1v1H0zM2 10h1v1H2zM4 10h2v1H4zM8 10h1v2H8zM10 10h1v1h-1zM12 10h3v1h-3zM16 10h1v1h-1zM18 10h3v1h-3zM0 12h1v1H0zM3 12h3v1H3zM10 12h1v1h-1zM12 12h1v1h-1zM14 12h3v1h-3zM18 12h1v1h-1zM20 12h1v1h-1zM8 14h1v1H8zM10 14h2v1h-2zM14 14h1v1h-1zM16 14h2v1h-2zM19 14h2v1h-2zM8 16h2v1H8zM11 16h1v1h-1zM14 16h1v2h-1zM16 16h1v1h-1zM18 16h1v3h-1zM20 16h1v1h-1zM8 18h2v1H8zM11 18h2v1h-2zM16 18h1v1h-1zM20 18h1v1h-1zM8 20h1v1H8zM10 20h4v1h-4zM15 20h2v1h-2zM19 20h2v1h-2z" fill="#0a1510"/>
              </svg>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default HackathonBanner;