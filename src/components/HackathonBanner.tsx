import { useRef, useState } from "react";
import { toPng } from "html-to-image";
import heroBg from "@/assets/shenzhen-hero.png";
import fishcakeLogo from "@/assets/fishcake-logo.png";
import aiweb3Logo from "@/assets/aiweb3-logo.png";

const HackathonBanner = () => {
  const bannerRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    if (!bannerRef.current || isDownloading) return;
    
    setIsDownloading(true);
    try {
      const dataUrl = await toPng(bannerRef.current, {
        cacheBust: true,
        pixelRatio: 3,
        backgroundColor: '#0a0f0a',
      });
      
      const link = document.createElement('a');
      link.download = 'hackathon-banner.png';
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error('Download failed:', error);
    } finally {
      setIsDownloading(false);
    }
  };
  // 80cm x 200cm = 1:2.5 aspect ratio (vertical/portrait)
  // Using 480px x 1200px for web preview
  return (
    <div className="flex flex-col items-center gap-4">
      {/* Download Button */}
      <button
        onClick={handleDownload}
        disabled={isDownloading}
        className="px-6 py-3 rounded-xl font-bold text-base flex items-center gap-2 transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
        style={{
          background: 'linear-gradient(135deg, #a3e635 0%, #22c55e 100%)',
          color: '#0a1510',
          boxShadow: '0 4px 20px rgba(163,230,53,0.4)'
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
        {isDownloading ? 'Generating...' : 'Download Banner (PNG)'}
      </button>
      
      <div
        ref={bannerRef}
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
      
      {/* FLOATING STARS - reduced by 30% for premium feel */}
      {[
        { top: '2%', left: '8%', size: 10, opacity: 0.8, color: '#FFB432' },
        { top: '8%', left: '75%', size: 8, opacity: 0.7, color: '#FFB432' },
        { top: '32%', right: '6%', size: 9, opacity: 0.6, color: '#FFB432' },
        { top: '55%', right: '8%', size: 8, opacity: 0.6, color: '#a3e635' },
        { top: '68%', left: '7%', size: 9, opacity: 0.7, color: '#FFB432' },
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
        
        {/* HEADER - with dark glass plate for institutional authority */}
        <div 
          className="flex items-center justify-center gap-5 mb-6 py-3 px-4 rounded-xl mx-auto"
          style={{
            background: 'rgba(10,15,10,0.6)',
            border: '1px solid rgba(255,180,50,0.15)',
            boxShadow: '0 0 30px rgba(255,180,50,0.1), inset 0 1px 0 rgba(255,255,255,0.05)'
          }}
        >
          <div className="flex items-center gap-3">
            <img src={fishcakeLogo} alt="Fishcake" className="w-12 h-12" style={{ filter: 'drop-shadow(0 0 12px rgba(255,180,50,0.7))' }} />
            <span className="font-black text-3xl tracking-tight" style={{ color: '#FFB432', textShadow: '0 0 20px rgba(255,180,50,0.5)' }}>Fishcake</span>
          </div>
          <span style={{ color: 'rgba(255,255,255,0.5)' }} className="text-4xl font-thin">×</span>
          <div className="flex items-center gap-3">
            <img src={aiweb3Logo} alt="AIWEB3" className="h-9" style={{ filter: 'drop-shadow(0 0 10px rgba(163,230,53,0.7))' }} />
            <span className="font-black text-3xl tracking-tight" style={{ color: '#a3e635', textShadow: '0 0 20px rgba(163,230,53,0.5)' }}>AIWEB3</span>
          </div>
        </div>
        
        {/* TITLE SECTION - 90% width centered (5% space each side) */}
        <div className="text-center mb-5" style={{ width: '90%', margin: '0 auto' }}>
          <h1 className="text-2xl font-black mb-3 tracking-tight" style={{ fontFamily: "'Exo 2', sans-serif" }}>
            <span 
              style={{ 
                color: '#FFB432', 
                textShadow: '0 0 30px rgba(255,180,50,0.7), 0 0 60px rgba(255,180,50,0.3)',
                fontSize: '1.1em'
              }}
            >AI</span>
            <span 
              style={{ 
                color: '#ec4899',
                textShadow: '0 0 20px rgba(236,72,153,0.6)'
              }} 
              className="mx-1"
            >×</span>
            <span 
              style={{ 
                color: '#a3e635',
                textShadow: '0 0 30px rgba(163,230,53,0.7), 0 0 60px rgba(163,230,53,0.3)',
                fontSize: '1.1em'
              }}
            >Web3</span>
            <span className="text-white ml-1" style={{ textShadow: '0 2px 12px rgba(0,0,0,0.4)', fontSize: '1.15em' }}> EventFi Builders</span>
          </h1>
          <p className="text-white/45 text-xs mb-1 tracking-wide">Building the next generation of</p>
          <p className="text-base font-bold">
            <span style={{ 
              color: '#a3e635',
              textShadow: '0 0 15px rgba(163,230,53,0.4)'
            }}>Multi-Chain EventFi Infrastructure</span>
            <span className="text-white/50"> & Web3 UX</span>
          </p>
        </div>
        
        {/* HERO TEXT - with glass panel effect floating above city */}
        <div 
          className="text-center mb-5 py-4 px-3 rounded-xl" 
          style={{ 
            width: '90%', 
            margin: '0 auto',
            background: 'rgba(10,15,10,0.4)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.3), 0 0 60px rgba(163,230,53,0.08)',
            backdropFilter: 'blur(4px)',
          }}
        >
          <h2 
            className="text-4xl font-black leading-none" 
            style={{ 
              fontFamily: "'Exo 2', 'Orbitron', sans-serif",
            }}
          >
            <span className="text-white" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.8), 0 2px 4px rgba(0,0,0,0.5)' }}>From </span>
            <span 
              style={{ 
                background: 'linear-gradient(135deg, #FFD700 0%, #FFB432 40%, #f59e0b 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 0 15px rgba(255,180,50,0.5))'
              }}
            >UI</span>
            <span className="text-white" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.8), 0 2px 4px rgba(0,0,0,0.5)' }}> to </span>
            <span 
              style={{ 
                background: 'linear-gradient(135deg, #a3e635 0%, #4ade80 50%, #22c55e 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 0 20px rgba(163,230,53,0.5))'
              }}
            >Multi-Chain</span>
          </h2>
          {/* BUILD EVENTFI - solid, no transparency, readable from 6-8 meters */}
          <h3 
            className="text-base mt-3 font-bold tracking-widest uppercase" 
            style={{ 
              fontFamily: "'Exo 2', sans-serif", 
              color: '#a3e635',
              letterSpacing: '0.15em',
              textShadow: '0 0 20px rgba(163,230,53,0.6), 0 2px 4px rgba(0,0,0,0.5)'
            }}
          >Build EventFi End-to-End</h3>
          <div 
            className="text-right pr-6 mt-1 text-sm" 
            style={{ 
              color: '#ec4899',
              opacity: 0.6,
              fontStyle: 'italic'
            }}
          >AI~</div>
        </div>
        
        {/* ON-SITE CHECK-IN BONUS - Moved here */}
        <div 
          className="rounded-2xl p-4 flex items-center justify-between mb-4"
          style={{ 
            background: 'linear-gradient(135deg, #FFB432 0%, #f59e0b 30%, #a3e635 75%, #22c55e 100%)',
            boxShadow: '0 8px 40px rgba(163,230,53,0.25), 0 4px 20px rgba(255,180,50,0.2)'
          }}
        >
          <div>
            <div className="flex items-center gap-2 mb-1">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="8" width="18" height="13" rx="2" fill="#0a1510"/>
                <path d="M12 8V6C12 4.343 13.343 3 15 3C16.657 3 18 4.343 18 6V8" stroke="#0a1510" strokeWidth="2" fill="none"/>
                <path d="M12 8V6C12 4.343 10.657 3 9 3C7.343 3 6 4.343 6 6V8" stroke="#0a1510" strokeWidth="2" fill="none"/>
                <rect x="10" y="8" width="4" height="13" fill="#ec4899"/>
                <rect x="3" y="11" width="18" height="3" fill="#ec4899"/>
              </svg>
              <span className="font-black text-base" style={{ color: '#0a1510' }}>On-Site Check-In Bonus</span>
            </div>
            <p style={{ color: '#1a2e0a' }} className="text-[11px] font-medium">Scan to Register →</p>
            <p className="font-black text-3xl" style={{ color: '#0a1510' }}>Get 30 FCC</p>
            <p className="text-[10px] font-medium" style={{ color: 'rgba(10,21,16,0.7)' }}>Limited to first 200 attendees</p>
          </div>
          {/* QR with max contrast */}
          <div className="w-22 h-22 bg-white rounded-xl p-2 flex-shrink-0" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.3)', width: '88px', height: '88px' }}>
            <svg viewBox="0 0 21 21" className="w-full h-full">
              <rect fill="white" width="21" height="21"/>
              <path d="M0 0h7v7H0zM14 0h7v7h-7zM0 14h7v7H0zM2 2h3v3H2zM16 2h3v3h-3zM2 16h3v3H2zM8 0h1v2H8zM10 0h1v1h-1zM12 0h1v2h-1zM8 3h1v1H8zM10 3h2v1h-2zM8 5h3v1H8zM12 5h1v1h-1zM0 8h2v1H0zM3 8h2v1H3zM6 8h1v1H6zM8 8h2v1H8zM11 8h1v1h-1zM13 8h1v1h-1zM15 8h1v1h-1zM17 8h2v1h-2zM20 8h1v1h-1zM0 10h1v1H0zM2 10h1v1H2zM4 10h2v1H4zM8 10h1v2H8zM10 10h1v1h-1zM12 10h3v1h-3zM16 10h1v1h-1zM18 10h3v1h-3zM0 12h1v1H0zM3 12h3v1H3zM10 12h1v1h-1zM12 12h1v1h-1zM14 12h3v1h-3zM18 12h1v1h-1zM20 12h1v1h-1zM8 14h1v1H8zM10 14h2v1h-2zM14 14h1v1h-1zM16 14h2v1h-2zM19 14h2v1h-2zM8 16h2v1H8zM11 16h1v1h-1zM14 16h1v2h-1zM16 16h1v1h-1zM18 16h1v3h-1zM20 16h1v1h-1zM8 18h2v1H8zM11 18h2v1h-2zM16 18h1v1h-1zM20 18h1v1h-1zM8 20h1v1H8zM10 20h4v1h-4zM15 20h2v1h-2zM19 20h2v1h-2z" fill="#000000"/>
            </svg>
          </div>
        </div>
        
        {/* SPACER FOR CITYSCAPE */}
        <div style={{ height: '100px' }} />
        
        {/* TRACK 1 - Multi-Chain */}
        <div 
          className="mb-4 p-5 rounded-2xl backdrop-blur-sm"
          style={{ 
            background: 'rgba(10,21,16,0.85)',
            border: '1px solid rgba(163,230,53,0.25)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)'
          }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div 
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ 
                background: 'linear-gradient(135deg, #a3e635 0%, #22c55e 100%)',
                boxShadow: '0 0 20px rgba(163,230,53,0.4)'
              }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0a1510" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.71 1.71"/>
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
              </svg>
            </div>
            <div>
              <h4 className="text-white font-black text-xl leading-tight">Multi-Chain EventFi</h4>
              <p className="text-lg font-bold" style={{ color: '#a3e635' }}>Innovation Track</p>
            </div>
          </div>
          <ul className="space-y-1.5 mb-4 text-sm text-white/85">
            {['Build multi-chain EventFi infrastructure', 'One-click wallet onboarding (EVM compatible)', 'USDT / USDC based on-chain events', 'Cross-chain ready architecture for FCC'].map((t, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full mt-2" style={{ background: '#FFB432' }} />
                {t}
              </li>
            ))}
          </ul>
          <div className="mb-3 text-xs text-white/80">
            {/* Row 1: Ethereum, BSC, OP, Base */}
            <div className="flex items-center justify-center gap-5 mb-2">
              <span className="flex items-center gap-1.5">
                <svg width="14" height="14" viewBox="0 0 256 417" fill="none">
                  <path d="M127.961 0L125.166 9.5V285.168L127.961 287.958L255.923 212.32L127.961 0Z" fill="#627EEA"/>
                  <path d="M127.961 0L0 212.32L127.961 287.958V154.158V0Z" fill="#8C8C8C"/>
                  <path d="M127.961 312.187L126.386 314.107V412.306L127.961 416.905L256 236.587L127.961 312.187Z" fill="#627EEA"/>
                  <path d="M127.961 416.905V312.187L0 236.587L127.961 416.905Z" fill="#8C8C8C"/>
                  <path d="M127.961 287.958L255.923 212.32L127.961 154.158V287.958Z" fill="#3C3C3B"/>
                  <path d="M0 212.32L127.961 287.958V154.158L0 212.32Z" fill="#141414"/>
                </svg>
                Ethereum
              </span>
              <span className="flex items-center gap-1.5">
                <svg width="14" height="14" viewBox="0 0 126 126" fill="none">
                  <circle cx="63" cy="63" r="63" fill="#F3BA2F"/>
                  <path d="M63 36.4L48.4 51L42.4 45L63 24.4L83.6 45L77.6 51L63 36.4ZM36.4 63L30.4 57L24.4 63L30.4 69L36.4 63ZM48.4 75L63 89.6L77.6 75L83.6 81L63 101.6L42.4 81L48.4 75ZM95.6 63L89.6 57L83.6 63L89.6 69L95.6 63ZM71 63L63 55L55 63L63 71L71 63Z" fill="white"/>
                </svg>
                BSC
              </span>
              <span className="flex items-center gap-1.5">
                <svg width="14" height="14" viewBox="0 0 28 28" fill="none">
                  <rect width="28" height="28" rx="6" fill="#FF0420"/>
                  <path d="M14 6L9 13.5L14 17L19 13.5L14 6Z" fill="white"/>
                  <path d="M14 18.5L9 15L14 22L19 15L14 18.5Z" fill="white" fillOpacity="0.7"/>
                </svg>
                OP
              </span>
              <span className="flex items-center gap-1.5">
                <svg width="14" height="14" viewBox="0 0 111 111" fill="none">
                  <circle cx="55.5" cy="55.5" r="55.5" fill="#0052FF"/>
                  <path d="M55.5 16C33.684 16 16 33.684 16 55.5C16 77.316 33.684 95 55.5 95C77.316 95 95 77.316 95 55.5C95 33.684 77.316 16 55.5 16ZM55.5 79C42.521 79 32 68.479 32 55.5C32 42.521 42.521 32 55.5 32C68.479 32 79 42.521 79 55.5C79 68.479 68.479 79 55.5 79Z" fill="white"/>
                </svg>
                Base
              </span>
            </div>
            {/* Row 2: Arbitrum, Dapplink */}
            <div className="flex items-center justify-center gap-5">
              <span className="flex items-center gap-1.5">
                <svg width="14" height="14" viewBox="0 0 40 40" fill="none">
                  <circle cx="20" cy="20" r="20" fill="#213147"/>
                  <path d="M20 8L28 24L24.5 26L20 18L15.5 26L12 24L20 8Z" fill="#12AAFF"/>
                  <path d="M20 20L25 30H22L20 26L18 30H15L20 20Z" fill="white"/>
                </svg>
                Arbitrum
              </span>
              <span className="flex items-center gap-1.5">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="12" fill="#1a1a2e"/>
                  <path d="M7 10C7 8.343 8.343 7 10 7H11V9H10C9.448 9 9 9.448 9 10V11H11V13H9V17H7V10Z" fill="#a3e635"/>
                  <path d="M17 14C17 15.657 15.657 17 14 17H13V15H14C14.552 15 15 14.552 15 14V13H13V11H15V7H17V14Z" fill="#a3e635"/>
                  <path d="M10 13H14V11H10V13Z" fill="#a3e635"/>
                </svg>
                Dapplink
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-base">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L15 8.5L22 9.5L17 14.5L18.5 22L12 18.5L5.5 22L7 14.5L2 9.5L9 8.5L12 2Z" fill="#FFB432"/>
              <path d="M12 5L13.8 9.2L18 9.8L15 12.8L15.8 17L12 15L8.2 17L9 12.8L6 9.8L10.2 9.2L12 5Z" fill="#0a1510" fillOpacity="0.2"/>
            </svg>
            <span style={{ color: '#FFB432' }} className="font-semibold">Prize Pool:</span>
            <span style={{ color: '#a3e635' }} className="font-black text-2xl">1500 USDT</span>
          </div>
        </div>
        
        {/* Subtle Divider */}
        <div className="h-px mx-12 my-2" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)' }} />
        
        {/* TRACK 2 - Design */}
        <div 
          className="mb-4 p-5 rounded-2xl backdrop-blur-sm"
          style={{ 
            background: 'rgba(26,13,24,0.85)',
            border: '1px solid rgba(236,72,153,0.25)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)'
          }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div 
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ 
                background: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
                boxShadow: '0 0 20px rgba(236,72,153,0.4)'
              }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="7" cy="17" r="3" fill="#0a1510"/>
                <circle cx="17" cy="17" r="3" fill="#0a1510"/>
                <circle cx="12" cy="7" r="3" fill="#0a1510"/>
                <path d="M7 14V10L12 7" stroke="#0a1510" strokeWidth="2"/>
                <path d="M17 14V10L12 7" stroke="#0a1510" strokeWidth="2"/>
                <circle cx="7" cy="17" r="1.5" fill="white"/>
                <circle cx="17" cy="17" r="1.5" fill="white"/>
                <circle cx="12" cy="7" r="1.5" fill="white"/>
              </svg>
            </div>
            <div>
              <h4 className="text-white font-black text-xl leading-tight">Web UI / UX</h4>
              <p className="text-lg font-bold" style={{ color: '#ec4899' }}>Design Track</p>
            </div>
          </div>
          <ul className="space-y-1.5 mb-4 text-sm text-white/85">
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full mt-2" style={{ background: '#FFB432' }} />Design the face of Web3 EventFi</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full mt-2" style={{ background: '#FFB432' }} />Improve fishcake.org & fishcake.io</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full mt-2" style={{ background: '#FFB432' }} />Mobile + desktop responsive UX</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full mt-2" style={{ background: '#FFB432' }} />Token / NFT / Event interaction flows</li>
          </ul>
          <div className="flex items-center gap-2 text-base">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="8" width="18" height="13" rx="2" fill="#ec4899"/>
              <path d="M12 8V6C12 4.343 13.343 3 15 3C16.657 3 18 4.343 18 6V8" stroke="#ec4899" strokeWidth="2" fill="none"/>
              <path d="M12 8V6C12 4.343 10.657 3 9 3C7.343 3 6 4.343 6 6V8" stroke="#ec4899" strokeWidth="2" fill="none"/>
              <rect x="10" y="8" width="4" height="13" fill="#db2777"/>
              <rect x="3" y="11" width="18" height="3" fill="#db2777"/>
            </svg>
            <span style={{ color: '#ec4899' }} className="font-semibold">Prize Pool:</span>
            <span style={{ color: '#ec4899' }} className="font-black text-2xl">200 USDT</span>
          </div>
        </div>
        
        {/* HACK THE FUTURE */}
        <div className="text-center my-3">
          <div className="flex items-center justify-center gap-2 mb-2">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L12 4M12 4L8 8L4 8L6 12L4 20L12 16L20 20L18 12L20 8L16 8L12 4Z" fill="url(#rocketGrad)" stroke="url(#rocketGrad)" strokeWidth="1"/>
              <defs>
                <linearGradient id="rocketGrad" x1="4" y1="2" x2="20" y2="20">
                  <stop stopColor="#FFB432"/>
                  <stop offset="0.5" stopColor="#ec4899"/>
                  <stop offset="1" stopColor="#a3e635"/>
                </linearGradient>
              </defs>
            </svg>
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
        
      </div>
    </div>
    </div>
  );
};

export default HackathonBanner;