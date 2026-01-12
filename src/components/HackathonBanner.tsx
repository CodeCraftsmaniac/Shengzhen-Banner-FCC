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
        background: 'linear-gradient(160deg, #2d1810 0%, #1a0d18 15%, #150d1a 30%, #0d1a12 50%, #0a1510 70%, #1a0d18 85%, #2d1810 100%)'
      }}
    >
      {/* Vibrant gradient overlay - Fishcake yellow/pink theme */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 30% 5%, rgba(255,180,50,0.35) 0%, transparent 40%),
            radial-gradient(ellipse at 70% 8%, rgba(236,72,153,0.3) 0%, transparent 35%),
            radial-gradient(ellipse at 15% 25%, rgba(236,72,153,0.2) 0%, transparent 30%),
            radial-gradient(ellipse at 85% 40%, rgba(163,230,53,0.15) 0%, transparent 35%),
            radial-gradient(ellipse at 50% 55%, rgba(255,180,50,0.12) 0%, transparent 40%),
            radial-gradient(ellipse at 20% 75%, rgba(163,230,53,0.18) 0%, transparent 35%),
            radial-gradient(ellipse at 80% 85%, rgba(236,72,153,0.2) 0%, transparent 30%),
            radial-gradient(ellipse at 50% 95%, rgba(255,180,50,0.25) 0%, transparent 35%)
          `,
        }}
      />
      
      {/* FLOATING STARS */}
      {[
        { top: '3%', left: '8%', size: 12, opacity: 0.9 },
        { top: '7%', right: '12%', size: 8, opacity: 0.7 },
        { top: '12%', left: '85%', size: 10, opacity: 0.8 },
        { top: '18%', left: '5%', size: 6, opacity: 0.6 },
        { top: '35%', right: '8%', size: 14, opacity: 0.9 },
        { top: '45%', left: '3%', size: 8, opacity: 0.7 },
        { top: '58%', right: '5%', size: 10, opacity: 0.8 },
        { top: '72%', left: '10%', size: 12, opacity: 0.85 },
        { top: '78%', right: '15%', size: 6, opacity: 0.6 },
        { top: '88%', left: '6%', size: 8, opacity: 0.7 },
        { top: '92%', right: '10%', size: 10, opacity: 0.8 },
      ].map((star, i) => (
        <div
          key={`star-${i}`}
          className="absolute"
          style={{
            top: star.top,
            left: star.left,
            right: star.right,
            width: star.size,
            height: star.size,
            opacity: star.opacity,
          }}
        >
          <svg viewBox="0 0 24 24" fill="#FFB432" style={{ filter: 'drop-shadow(0 0 4px rgba(255,180,50,0.8))' }}>
            <path d="M12 2L14.09 8.26L20.18 9.27L15.54 13.14L16.82 19.02L12 16.27L7.18 19.02L8.46 13.14L3.82 9.27L9.91 8.26L12 2Z" />
          </svg>
        </div>
      ))}
      
      {/* FLOATING CIRCLES */}
      {[
        { top: '5%', left: '25%', size: 20, color: '#ec4899', opacity: 0.3 },
        { top: '10%', right: '25%', size: 14, color: '#FFB432', opacity: 0.25 },
        { top: '22%', left: '90%', size: 24, color: '#a3e635', opacity: 0.2 },
        { top: '38%', left: '2%', size: 18, color: '#ec4899', opacity: 0.25 },
        { top: '52%', right: '2%', size: 16, color: '#FFB432', opacity: 0.3 },
        { top: '65%', left: '92%', size: 22, color: '#a3e635', opacity: 0.2 },
        { top: '82%', left: '2%', size: 20, color: '#ec4899', opacity: 0.25 },
        { top: '95%', right: '25%', size: 16, color: '#FFB432', opacity: 0.3 },
      ].map((circle, i) => (
        <div
          key={`circle-${i}`}
          className="absolute rounded-full"
          style={{
            top: circle.top,
            left: circle.left,
            right: circle.right,
            width: circle.size,
            height: circle.size,
            background: circle.color,
            opacity: circle.opacity,
            filter: `blur(1px) drop-shadow(0 0 8px ${circle.color})`,
          }}
        />
      ))}
      
      {/* CHAIN LOGOS IN BACKGROUND */}
      {/* Ethereum */}
      <div className="absolute" style={{ top: '6%', right: '6%', opacity: 0.15 }}>
        <svg width="40" height="40" viewBox="0 0 320 512" fill="#627eea">
          <path d="M311.9 260.8L160 353.6 8 260.8 160 0l151.9 260.8zM160 383.4L8 290.6 160 512l152-221.4-152 92.8z"/>
        </svg>
      </div>
      {/* BSC */}
      <div className="absolute" style={{ top: '14%', left: '4%', opacity: 0.12 }}>
        <svg width="36" height="36" viewBox="0 0 126 126" fill="#f3ba2f">
          <path d="M63 0L77.4 14.4L38.4 53.4L24 39L63 0ZM87.6 24.6L102 39L63 78L24 39L38.4 53.4L63 28.8L87.6 53.4L102 39L87.6 24.6ZM14.4 48.6L0 63L14.4 77.4L28.8 63L14.4 48.6ZM111.6 48.6L97.2 63L111.6 77.4L126 63L111.6 48.6ZM63 48L77.4 62.4L63 76.8L48.6 62.4L63 48ZM38.4 72.6L24 87L63 126L102 87L87.6 72.6L63 97.2L38.4 72.6Z"/>
        </svg>
      </div>
      {/* Optimism/OP */}
      <div className="absolute flex items-center justify-center rounded" style={{ top: '28%', right: '4%', opacity: 0.2, width: 32, height: 32, background: '#ff0420' }}>
        <span style={{ color: 'white', fontWeight: 900, fontSize: 12 }}>OP</span>
      </div>
      {/* Base */}
      <div className="absolute" style={{ top: '42%', left: '2%', opacity: 0.12 }}>
        <svg width="32" height="32" viewBox="0 0 111 111" fill="#0052FF">
          <path d="M55.5 111C86.1518 111 111 86.1518 111 55.5C111 24.8482 86.1518 0 55.5 0C24.8482 0 0 24.8482 0 55.5C0 86.1518 24.8482 111 55.5 111Z"/>
          <path d="M55.4209 92.8571C77.0662 92.8571 94.7209 75.2024 94.7209 53.5571C94.7209 31.9118 77.0662 14.2571 55.4209 14.2571C35.6174 14.2571 19.1257 28.8883 16.4209 47.8571H68.4209V59.2571H16.4209C19.1257 78.2259 35.6174 92.8571 55.4209 92.8571Z" fill="white"/>
        </svg>
      </div>
      {/* Arbitrum */}
      <div className="absolute" style={{ top: '55%', right: '3%', opacity: 0.15 }}>
        <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
          <path d="M20.0001 4L35 13V27L20.0001 36L5 27V13L20.0001 4Z" fill="#213147"/>
          <path d="M20.5 14.5L27 24L23.5 26L18 18L20.5 14.5Z" fill="#12AAFF"/>
          <path d="M22 26L18 18L14 26H10L18 12L26 26H22Z" fill="white"/>
        </svg>
      </div>
      {/* Dapplink */}
      <div className="absolute flex items-center justify-center" style={{ top: '68%', left: '3%', opacity: 0.15 }}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill="#a3e635">
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
        </svg>
      </div>
      {/* FCC Logo */}
      <div className="absolute flex items-center justify-center" style={{ top: '25%', left: '6%', opacity: 0.12 }}>
        <img src={fishcakeLogo} alt="FCC" style={{ width: 36, height: 36, filter: 'grayscale(50%) brightness(1.2)' }} />
      </div>
      {/* Second set - lower opacity, different positions */}
      <div className="absolute" style={{ top: '75%', right: '5%', opacity: 0.1 }}>
        <svg width="28" height="28" viewBox="0 0 320 512" fill="#627eea">
          <path d="M311.9 260.8L160 353.6 8 260.8 160 0l151.9 260.8zM160 383.4L8 290.6 160 512l152-221.4-152 92.8z"/>
        </svg>
      </div>
      <div className="absolute flex items-center justify-center" style={{ top: '85%', left: '5%', opacity: 0.1 }}>
        <img src={fishcakeLogo} alt="FCC" style={{ width: 28, height: 28, filter: 'grayscale(50%) brightness(1.2)' }} />
      </div>
      <div className="absolute" style={{ top: '48%', left: '88%', opacity: 0.1 }}>
        <svg width="24" height="24" viewBox="0 0 126 126" fill="#f3ba2f">
          <path d="M63 0L77.4 14.4L38.4 53.4L24 39L63 0ZM87.6 24.6L102 39L63 78L24 39L38.4 53.4L63 28.8L87.6 53.4L102 39L87.6 24.6ZM14.4 48.6L0 63L14.4 77.4L28.8 63L14.4 48.6ZM111.6 48.6L97.2 63L111.6 77.4L126 63L111.6 48.6ZM63 48L77.4 62.4L63 76.8L48.6 62.4L63 48ZM38.4 72.6L24 87L63 126L102 87L87.6 72.6L63 97.2L38.4 72.6Z"/>
        </svg>
      </div>
      
      {/* CITYSCAPE BACKGROUND - positioned in middle */}
      <div 
        className="absolute left-0 right-0"
        style={{
          top: '240px',
          height: '350px',
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 70%',
          opacity: 0.85
        }}
      />
      {/* Top gradient fade */}
      <div className="absolute left-0 right-0 top-0" style={{ height: '320px', background: 'linear-gradient(180deg, rgba(45,24,16,0.95) 30%, transparent)' }} />
      {/* Bottom gradient fade */}
      <div className="absolute left-0 right-0" style={{ top: '450px', height: '200px', background: 'linear-gradient(0deg, rgba(13,26,13,0.98) 40%, transparent)' }} />
      
      {/* Decorative glow elements */}
      <div className="absolute" style={{ top: '40px', left: '15px', width: '150px', height: '150px', background: 'radial-gradient(circle, rgba(255,180,50,0.3) 0%, transparent 70%)', filter: 'blur(40px)' }} />
      <div className="absolute" style={{ top: '80px', right: '20px', width: '120px', height: '120px', background: 'radial-gradient(circle, rgba(236,72,153,0.35) 0%, transparent 70%)', filter: 'blur(35px)' }} />
      <div className="absolute" style={{ bottom: '350px', left: '50%', transform: 'translateX(-50%)', width: '250px', height: '120px', background: 'radial-gradient(circle, rgba(163,230,53,0.25) 0%, transparent 70%)', filter: 'blur(50px)' }} />
      <div className="absolute" style={{ bottom: '100px', right: '30px', width: '100px', height: '100px', background: 'radial-gradient(circle, rgba(255,180,50,0.25) 0%, transparent 70%)', filter: 'blur(30px)' }} />
      <div className="absolute" style={{ bottom: '150px', left: '20px', width: '120px', height: '120px', background: 'radial-gradient(circle, rgba(236,72,153,0.2) 0%, transparent 70%)', filter: 'blur(35px)' }} />
      
      {/* CONTENT */}
      <div className="relative z-10 h-full flex flex-col text-white p-8">
        
        {/* HEADER */}
        <div className="flex items-center justify-center gap-3 mb-5">
          <img src={fishcakeLogo} alt="Fishcake" className="w-14 h-14" style={{ filter: 'drop-shadow(0 0 12px rgba(255,180,50,0.6))' }} />
          <span className="font-black text-2xl" style={{ color: '#FFB432', textShadow: '0 0 20px rgba(255,180,50,0.5)' }}>Fishcake</span>
          <span style={{ color: '#ec4899', textShadow: '0 0 15px rgba(236,72,153,0.5)' }} className="text-2xl font-light">×</span>
          <div 
            className="w-10 h-10 rounded-lg flex items-center justify-center text-sm font-black"
            style={{ 
              background: 'linear-gradient(135deg, #a3e635 0%, #22c55e 100%)',
              color: '#0a1510',
              boxShadow: '0 0 25px rgba(163,230,53,0.5)'
            }}
          >Ai</div>
          <span className="font-black text-2xl" style={{ color: '#a3e635', textShadow: '0 0 20px rgba(163,230,53,0.5)' }}>AIWEB3</span>
        </div>
        
        {/* TITLE SECTION */}
        <div className="text-center mb-4">
          <h1 className="text-2xl font-black mb-2">
            <span style={{ color: '#FFB432', textShadow: '0 0 15px rgba(255,180,50,0.4)' }}>AI</span>
            <span style={{ color: '#ec4899', textShadow: '0 0 15px rgba(236,72,153,0.4)' }} className="mx-2">×</span>
            <span style={{ color: '#a3e635', textShadow: '0 0 15px rgba(163,230,53,0.4)' }}>Web3</span>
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
            From <span style={{ color: '#FFB432', textShadow: '0 0 30px rgba(255,180,50,0.6)' }}>UI</span> to <span style={{ color: '#a3e635', textShadow: '0 0 30px rgba(163,230,53,0.6)' }}>Multi-Chain</span>
          </h2>
          <h3 className="text-xl" style={{ fontFamily: "'Orbitron', sans-serif", color: 'rgba(255,255,255,0.5)' }}>Build EventFi End-to-End</h3>
          <div className="text-right pr-4 -mt-4" style={{ color: '#ec4899', opacity: 0.7, textShadow: '0 0 10px rgba(236,72,153,0.5)' }}>AI~</div>
        </div>
        
        {/* SPACER FOR CITYSCAPE */}
        <div style={{ height: '160px' }} />
        
        {/* TRACK 1 - Multi-Chain */}
        <div 
          className="mb-4 p-5 rounded-2xl"
          style={{ 
            background: 'linear-gradient(135deg, rgba(163,230,53,0.15) 0%, rgba(0,0,0,0.7) 50%, rgba(163,230,53,0.08) 100%)',
            border: '1px solid rgba(163,230,53,0.35)',
            boxShadow: '0 0 40px rgba(163,230,53,0.15), inset 0 1px 0 rgba(255,255,255,0.1)'
          }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div 
              className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
              style={{ 
                background: 'linear-gradient(135deg, #a3e635 0%, #22c55e 100%)',
                boxShadow: '0 0 25px rgba(163,230,53,0.5)'
              }}
            >🔗</div>
            <div>
              <h4 className="text-white font-black text-xl leading-tight">Multi-Chain EventFi</h4>
              <p className="text-lg font-bold" style={{ color: '#a3e635', textShadow: '0 0 10px rgba(163,230,53,0.4)' }}>Innovation Track</p>
            </div>
          </div>
          <ul className="space-y-1.5 mb-4 text-sm text-white/85">
            {['Build multi-chain EventFi infrastructure', 'One-click wallet onboarding (EVM compatible)', 'USDT / USDC based on-chain events', 'Cross-chain ready architecture for FCC'].map((t, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="w-2 h-2 rounded-full mt-1.5" style={{ background: 'linear-gradient(135deg, #FFB432 0%, #f59e0b 100%)', boxShadow: '0 0 10px rgba(255,180,50,0.6)' }} />
                {t}
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3 mb-3 text-xs text-white/75 flex-wrap">
            <span className="flex items-center gap-1">
              <svg width="12" height="12" viewBox="0 0 320 512" fill="#627eea"><path d="M311.9 260.8L160 353.6 8 260.8 160 0l151.9 260.8zM160 383.4L8 290.6 160 512l152-221.4-152 92.8z"/></svg>
              Ethereum
            </span>
            <span className="flex items-center gap-1">
              <svg width="12" height="12" viewBox="0 0 126 126" fill="#f3ba2f"><path d="M63 0L77.4 14.4L38.4 53.4L24 39L63 0ZM87.6 24.6L102 39L63 78L24 39L38.4 53.4L63 28.8L87.6 53.4L102 39L87.6 24.6ZM14.4 48.6L0 63L14.4 77.4L28.8 63L14.4 48.6ZM111.6 48.6L97.2 63L111.6 77.4L126 63L111.6 48.6ZM63 48L77.4 62.4L63 76.8L48.6 62.4L63 48ZM38.4 72.6L24 87L63 126L102 87L87.6 72.6L63 97.2L38.4 72.6Z"/></svg>
              BSC
            </span>
            <span className="flex items-center gap-1">
              <span className="px-1 py-0.5 rounded text-[9px] font-bold" style={{ background: '#ff0420', color: 'white' }}>OP</span>
              Base
            </span>
            <span className="flex items-center gap-1">
              <svg width="14" height="14" viewBox="0 0 40 40" fill="none"><path d="M20 4L35 13V27L20 36L5 27V13L20 4Z" fill="#213147"/><path d="M20.5 14.5L27 24L23.5 26L18 18L20.5 14.5Z" fill="#12AAFF"/><path d="M22 26L18 18L14 26H10L18 12L26 26H22Z" fill="white"/></svg>
              Arbitrum
            </span>
            <span className="flex items-center gap-1">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="#a3e635"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
              Dapplink
            </span>
          </div>
          <div className="flex items-center gap-2 text-base">
            <span className="text-2xl">🏆</span>
            <span style={{ color: '#FFB432' }} className="font-semibold">Prize Pool:</span>
            <span style={{ color: '#a3e635', textShadow: '0 0 25px rgba(163,230,53,0.6)' }} className="font-black text-2xl">1500 USDT</span>
          </div>
        </div>
        
        {/* Horizontal Divider */}
        <div className="h-px mx-4 my-2" style={{ background: 'linear-gradient(90deg, transparent, rgba(236,72,153,0.5), rgba(255,180,50,0.5), transparent)' }} />
        
        {/* TRACK 2 - Design */}
        <div 
          className="mb-4 p-5 rounded-2xl"
          style={{ 
            background: 'linear-gradient(135deg, rgba(236,72,153,0.15) 0%, rgba(0,0,0,0.7) 50%, rgba(236,72,153,0.08) 100%)',
            border: '1px solid rgba(236,72,153,0.35)',
            boxShadow: '0 0 40px rgba(236,72,153,0.15), inset 0 1px 0 rgba(255,255,255,0.1)'
          }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div 
              className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
              style={{ 
                background: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
                boxShadow: '0 0 25px rgba(236,72,153,0.5)'
              }}
            >🎨</div>
            <div>
              <h4 className="text-white font-black text-xl leading-tight">Web UI / UX</h4>
              <p className="text-lg font-bold" style={{ color: '#ec4899', textShadow: '0 0 10px rgba(236,72,153,0.4)' }}>Design Track</p>
            </div>
          </div>
          <ul className="space-y-1.5 mb-4 text-sm text-white/85">
            <li className="flex items-start gap-2"><span className="w-2 h-2 rounded-full mt-1.5" style={{ background: 'linear-gradient(135deg, #FFB432 0%, #f59e0b 100%)', boxShadow: '0 0 10px rgba(255,180,50,0.6)' }} />Design the face of Web3 EventFi</li>
            <li className="flex items-start gap-2"><span className="w-2 h-2 rounded-full mt-1.5" style={{ background: 'linear-gradient(135deg, #FFB432 0%, #f59e0b 100%)', boxShadow: '0 0 10px rgba(255,180,50,0.6)' }} />Improve fishcake.org & fishcake.io</li>
            <li className="flex items-start gap-2"><span className="w-2 h-2 rounded-full mt-1.5" style={{ background: 'linear-gradient(135deg, #FFB432 0%, #f59e0b 100%)', boxShadow: '0 0 10px rgba(255,180,50,0.6)' }} />Mobile + desktop responsive UX</li>
            <li className="flex items-start gap-2"><span className="w-2 h-2 rounded-full mt-1.5" style={{ background: 'linear-gradient(135deg, #FFB432 0%, #f59e0b 100%)', boxShadow: '0 0 10px rgba(255,180,50,0.6)' }} />Token / NFT / Event interaction flows</li>
          </ul>
          <div className="flex items-center gap-2 text-base">
            <span className="text-2xl">🎁</span>
            <span style={{ color: '#ec4899' }} className="font-semibold">Prize Pool:</span>
            <span style={{ color: '#ec4899', textShadow: '0 0 25px rgba(236,72,153,0.6)' }} className="font-black text-2xl">200 USDT</span>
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
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 0 10px rgba(255,180,50,0.3))'
              }}
            >Hack the Future of EventFi</h4>
          </div>
          <p className="text-sm text-white/65">Build real products · Ship on-chain · Scale across chains</p>
        </div>
        
        {/* FOOTER - QR Section */}
        <div className="mt-auto">
          <div 
            className="rounded-2xl p-5 flex items-center justify-between"
            style={{ 
              background: 'linear-gradient(135deg, #FFB432 0%, #f59e0b 25%, #a3e635 75%, #22c55e 100%)',
              boxShadow: '0 0 50px rgba(163,230,53,0.35), 0 0 80px rgba(255,180,50,0.25)'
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
            <div className="w-24 h-24 bg-white rounded-xl p-1.5 flex-shrink-0" style={{ boxShadow: '0 4px 25px rgba(0,0,0,0.35)' }}>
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