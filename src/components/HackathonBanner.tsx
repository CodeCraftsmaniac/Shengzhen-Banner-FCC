import heroBg from "@/assets/shenzhen-hero.png";
import fishcakeLogo from "@/assets/fishcake-logo.png";
import aiweb3Logo from "@/assets/aiweb3-logo.png";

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
        background: '#0a0f0a'
      }}
    >
      {/* Unified seamless gradient background */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            linear-gradient(180deg, 
              rgba(45,24,16,0.9) 0%, 
              rgba(26,13,24,0.7) 8%, 
              rgba(10,15,10,0.4) 20%, 
              transparent 35%,
              transparent 50%,
              rgba(10,15,10,0.5) 65%,
              rgba(13,26,18,0.8) 80%,
              rgba(20,15,10,0.9) 100%
            )
          `,
        }}
      />
      
      {/* Smooth color accents - large soft glows */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 40% at 50% 0%, rgba(255,180,50,0.25) 0%, transparent 100%),
            radial-gradient(ellipse 60% 30% at 80% 5%, rgba(236,72,153,0.2) 0%, transparent 100%),
            radial-gradient(ellipse 50% 25% at 20% 10%, rgba(236,72,153,0.15) 0%, transparent 100%),
            radial-gradient(ellipse 100% 50% at 50% 50%, rgba(163,230,53,0.08) 0%, transparent 100%),
            radial-gradient(ellipse 80% 40% at 50% 100%, rgba(255,180,50,0.2) 0%, transparent 100%),
            radial-gradient(ellipse 60% 30% at 20% 95%, rgba(163,230,53,0.15) 0%, transparent 100%)
          `,
        }}
      />
      
      {/* FLOATING STARS - scattered throughout */}
      {[
        { top: '2%', left: '8%', size: 10, opacity: 0.8, color: '#FFB432' },
        { top: '5%', right: '15%', size: 7, opacity: 0.6, color: '#ec4899' },
        { top: '8%', left: '75%', size: 8, opacity: 0.7, color: '#FFB432' },
        { top: '15%', left: '5%', size: 6, opacity: 0.5, color: '#a3e635' },
        { top: '32%', right: '6%', size: 9, opacity: 0.6, color: '#FFB432' },
        { top: '38%', left: '4%', size: 7, opacity: 0.5, color: '#ec4899' },
        { top: '55%', right: '8%', size: 8, opacity: 0.6, color: '#a3e635' },
        { top: '68%', left: '7%', size: 9, opacity: 0.7, color: '#FFB432' },
        { top: '75%', right: '12%', size: 6, opacity: 0.5, color: '#ec4899' },
        { top: '85%', left: '10%', size: 7, opacity: 0.6, color: '#a3e635' },
        { top: '92%', right: '8%', size: 8, opacity: 0.7, color: '#FFB432' },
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
          <svg viewBox="0 0 24 24" fill={star.color} style={{ filter: `drop-shadow(0 0 3px ${star.color})` }}>
            <path d="M12 2L14.09 8.26L20.18 9.27L15.54 13.14L16.82 19.02L12 16.27L7.18 19.02L8.46 13.14L3.82 9.27L9.91 8.26L12 2Z" />
          </svg>
        </div>
      ))}
      
      {/* FLOATING CIRCLES - soft ambient dots */}
      {[
        { top: '4%', left: '30%', size: 6, color: '#ec4899', opacity: 0.4 },
        { top: '12%', right: '30%', size: 4, color: '#FFB432', opacity: 0.35 },
        { top: '20%', left: '88%', size: 5, color: '#a3e635', opacity: 0.3 },
        { top: '35%', left: '3%', size: 5, color: '#ec4899', opacity: 0.3 },
        { top: '48%', right: '4%', size: 4, color: '#FFB432', opacity: 0.35 },
        { top: '62%', left: '90%', size: 6, color: '#a3e635', opacity: 0.3 },
        { top: '78%', left: '4%', size: 5, color: '#ec4899', opacity: 0.35 },
        { top: '88%', right: '30%', size: 4, color: '#FFB432', opacity: 0.4 },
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
            boxShadow: `0 0 8px ${circle.color}`,
          }}
        />
      ))}
      
      {/* CHAIN LOGOS IN BACKGROUND - very subtle */}
      <div className="absolute" style={{ top: '4%', right: '5%', opacity: 0.08 }}>
        <svg width="32" height="32" viewBox="0 0 320 512" fill="#627eea">
          <path d="M311.9 260.8L160 353.6 8 260.8 160 0l151.9 260.8zM160 383.4L8 290.6 160 512l152-221.4-152 92.8z"/>
        </svg>
      </div>
      <div className="absolute" style={{ top: '12%', left: '4%', opacity: 0.06 }}>
        <svg width="28" height="28" viewBox="0 0 126 126" fill="#f3ba2f">
          <path d="M63 0L77.4 14.4L38.4 53.4L24 39L63 0ZM87.6 24.6L102 39L63 78L24 39L38.4 53.4L63 28.8L87.6 53.4L102 39L87.6 24.6ZM14.4 48.6L0 63L14.4 77.4L28.8 63L14.4 48.6ZM111.6 48.6L97.2 63L111.6 77.4L126 63L111.6 48.6ZM63 48L77.4 62.4L63 76.8L48.6 62.4L63 48ZM38.4 72.6L24 87L63 126L102 87L87.6 72.6L63 97.2L38.4 72.6Z"/>
        </svg>
      </div>
      <div className="absolute flex items-center justify-center rounded" style={{ top: '22%', right: '5%', opacity: 0.1, width: 24, height: 24, background: '#ff0420' }}>
        <span style={{ color: 'white', fontWeight: 900, fontSize: 9 }}>OP</span>
      </div>
      <div className="absolute" style={{ top: '52%', right: '4%', opacity: 0.08 }}>
        <svg width="28" height="28" viewBox="0 0 40 40" fill="none">
          <path d="M20 4L35 13V27L20 36L5 27V13L20 4Z" fill="#213147"/>
          <path d="M20.5 14.5L27 24L23.5 26L18 18L20.5 14.5Z" fill="#12AAFF"/>
          <path d="M22 26L18 18L14 26H10L18 12L26 26H22Z" fill="white"/>
        </svg>
      </div>
      <div className="absolute" style={{ top: '65%', left: '4%', opacity: 0.08 }}>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="#a3e635" stroke="#a3e635" strokeWidth="1">
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
        </svg>
      </div>
      <div className="absolute" style={{ top: '18%', left: '5%', opacity: 0.06 }}>
        <img src={fishcakeLogo} alt="FCC" style={{ width: 28, height: 28, filter: 'grayscale(30%) brightness(1.3)' }} />
      </div>
      <div className="absolute" style={{ top: '72%', right: '5%', opacity: 0.05 }}>
        <svg width="24" height="24" viewBox="0 0 320 512" fill="#627eea">
          <path d="M311.9 260.8L160 353.6 8 260.8 160 0l151.9 260.8zM160 383.4L8 290.6 160 512l152-221.4-152 92.8z"/>
        </svg>
      </div>
      <div className="absolute" style={{ top: '82%', left: '6%', opacity: 0.05 }}>
        <img src={fishcakeLogo} alt="FCC" style={{ width: 22, height: 22, filter: 'grayscale(30%) brightness(1.3)' }} />
      </div>
      <div className="absolute" style={{ top: '42%', left: '3%', opacity: 0.06 }}>
        <svg width="24" height="24" viewBox="0 0 126 126" fill="#f3ba2f">
          <path d="M63 0L77.4 14.4L38.4 53.4L24 39L63 0ZM87.6 24.6L102 39L63 78L24 39L38.4 53.4L63 28.8L87.6 53.4L102 39L87.6 24.6ZM14.4 48.6L0 63L14.4 77.4L28.8 63L14.4 48.6ZM111.6 48.6L97.2 63L111.6 77.4L126 63L111.6 48.6ZM63 48L77.4 62.4L63 76.8L48.6 62.4L63 48ZM38.4 72.6L24 87L63 126L102 87L87.6 72.6L63 97.2L38.4 72.6Z"/>
        </svg>
      </div>
      
      {/* CITYSCAPE BACKGROUND - seamlessly blended */}
      <div 
        className="absolute left-0 right-0"
        style={{
          top: '220px',
          height: '380px',
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 65%',
          opacity: 0.75,
          maskImage: 'linear-gradient(180deg, transparent 0%, black 15%, black 70%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, black 15%, black 70%, transparent 100%)'
        }}
      />
      
      {/* CONTENT */}
      <div className="relative z-10 h-full flex flex-col text-white p-8">
        
        {/* HEADER */}
        <div className="flex items-center justify-center gap-4 mb-5">
          <div className="flex items-center gap-2">
            <img src={fishcakeLogo} alt="Fishcake" className="w-10 h-10" style={{ filter: 'drop-shadow(0 0 10px rgba(255,180,50,0.6))' }} />
            <span className="font-black text-2xl tracking-tight" style={{ color: '#FFB432', textShadow: '0 0 15px rgba(255,180,50,0.4)' }}>Fishcake</span>
          </div>
          <span style={{ color: 'rgba(255,255,255,0.4)' }} className="text-3xl font-extralight">×</span>
          <div className="flex items-center gap-2">
            <img src={aiweb3Logo} alt="AIWEB3" className="h-6" style={{ filter: 'drop-shadow(0 0 8px rgba(163,230,53,0.6))' }} />
            <span className="font-black text-2xl tracking-tight" style={{ color: '#a3e635', textShadow: '0 0 15px rgba(163,230,53,0.4)' }}>AIWEB3</span>
          </div>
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
            From <span style={{ color: '#FFB432', textShadow: '0 0 25px rgba(255,180,50,0.5)' }}>UI</span> to <span style={{ color: '#a3e635', textShadow: '0 0 25px rgba(163,230,53,0.5)' }}>Multi-Chain</span>
          </h2>
          <h3 className="text-xl" style={{ fontFamily: "'Orbitron', sans-serif", color: 'rgba(255,255,255,0.5)' }}>Build EventFi End-to-End</h3>
          <div className="text-right pr-4 -mt-4" style={{ color: '#ec4899', opacity: 0.6 }}>AI~</div>
        </div>
        
        {/* SPACER FOR CITYSCAPE */}
        <div style={{ height: '180px' }} />
        
        {/* TRACK 1 - Multi-Chain */}
        <div 
          className="mb-3 p-4 rounded-xl backdrop-blur-sm"
          style={{ 
            background: 'rgba(10,21,16,0.9)',
            border: '1px solid rgba(163,230,53,0.2)',
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div 
                className="w-9 h-9 rounded-lg flex items-center justify-center text-lg"
                style={{ background: 'linear-gradient(135deg, #a3e635 0%, #22c55e 100%)' }}
              >🔗</div>
              <div>
                <h4 className="text-white font-bold text-base">Multi-Chain EventFi</h4>
                <p className="text-xs font-medium" style={{ color: '#a3e635' }}>Innovation Track</p>
              </div>
            </div>
            <div className="text-right">
              <span className="font-black text-xl" style={{ color: '#a3e635' }}>1500</span>
              <span className="text-xs text-white/60 ml-1">USDT</span>
            </div>
          </div>
          <p className="text-xs text-white/70 mb-2">Build multi-chain infrastructure with one-click wallet onboarding & cross-chain EventFi</p>
          <div className="flex items-center gap-2 text-[10px] text-white/50">
            <svg width="10" height="10" viewBox="0 0 320 512" fill="#627eea"><path d="M311.9 260.8L160 353.6 8 260.8 160 0l151.9 260.8zM160 383.4L8 290.6 160 512l152-221.4-152 92.8z"/></svg>
            <svg width="10" height="10" viewBox="0 0 126 126" fill="#f3ba2f"><path d="M63 0L77.4 14.4L38.4 53.4L24 39L63 0ZM87.6 24.6L102 39L63 78L24 39L38.4 53.4L63 28.8L87.6 53.4L102 39L87.6 24.6ZM14.4 48.6L0 63L14.4 77.4L28.8 63L14.4 48.6ZM111.6 48.6L97.2 63L111.6 77.4L126 63L111.6 48.6ZM63 48L77.4 62.4L63 76.8L48.6 62.4L63 48ZM38.4 72.6L24 87L63 126L102 87L87.6 72.6L63 97.2L38.4 72.6Z"/></svg>
            <span className="px-1 rounded text-[8px] font-bold" style={{ background: '#ff0420', color: 'white' }}>OP</span>
            <svg width="12" height="12" viewBox="0 0 40 40" fill="none"><path d="M20 4L35 13V27L20 36L5 27V13L20 4Z" fill="#213147"/><path d="M20.5 14.5L27 24L23.5 26L18 18L20.5 14.5Z" fill="#12AAFF"/><path d="M22 26L18 18L14 26H10L18 12L26 26H22Z" fill="white"/></svg>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="#a3e635"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          </div>
        </div>
        
        {/* TRACK 2 - Design */}
        <div 
          className="mb-3 p-4 rounded-xl backdrop-blur-sm"
          style={{ 
            background: 'rgba(26,13,24,0.9)',
            border: '1px solid rgba(236,72,153,0.2)',
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div 
                className="w-9 h-9 rounded-lg flex items-center justify-center text-lg"
                style={{ background: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)' }}
              >🎨</div>
              <div>
                <h4 className="text-white font-bold text-base">Web UI / UX</h4>
                <p className="text-xs font-medium" style={{ color: '#ec4899' }}>Design Track</p>
              </div>
            </div>
            <div className="text-right">
              <span className="font-black text-xl" style={{ color: '#ec4899' }}>200</span>
              <span className="text-xs text-white/60 ml-1">USDT</span>
            </div>
          </div>
          <p className="text-xs text-white/70">Design Web3 EventFi interfaces · fishcake.org/io · Mobile & desktop responsive</p>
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
              background: 'linear-gradient(135deg, #FFB432 0%, #f59e0b 30%, #a3e635 75%, #22c55e 100%)',
              boxShadow: '0 8px 40px rgba(163,230,53,0.25), 0 4px 20px rgba(255,180,50,0.2)'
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
            <div className="w-24 h-24 bg-white rounded-xl p-1.5 flex-shrink-0" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.25)' }}>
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