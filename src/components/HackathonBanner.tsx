import cityBg from "@/assets/cityscape-bg.png";

const FishcakeLogo = () => (
  <div className="flex items-center gap-2">
    <div className="w-8 h-8 rounded-lg bg-pink-500 flex items-center justify-center text-lg">🐙</div>
    <span className="font-semibold text-white text-lg">Fishcake</span>
  </div>
);

const AIWeb3Logo = () => (
  <div className="flex items-center gap-1.5">
    <div className="w-7 h-7 rounded bg-white/10 flex items-center justify-center text-xs font-bold text-white border border-white/20">Ai</div>
    <span className="font-semibold text-white text-lg">AIWEB3</span>
  </div>
);

const ChainBadge = ({ icon, name }: { icon: string; name: string }) => (
  <div className="chain-badge">
    <span>{icon}</span>
    <span className="text-white/80">{name}</span>
  </div>
);

const BulletPoint = ({ children }: { children: React.ReactNode }) => (
  <li className="flex items-start gap-2 text-white/85 text-sm leading-relaxed">
    <div className="bullet-point mt-1.5" />
    <span>{children}</span>
  </li>
);

const HackathonBanner = () => {
  return (
    <div className="banner-container w-full max-w-[400px] mx-auto relative">
      {/* Background Image */}
      <div 
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage: `url(${cityBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 30%',
        }}
      />
      
      {/* Dark overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-banner-dark/95 via-banner-dark/70 to-banner-dark/95" />
      
      {/* Aurora glow overlay */}
      <div className="banner-glow-overlay animate-pulse-glow" />
      
      {/* Content */}
      <div className="relative z-10 p-6 flex flex-col h-full">
        
        {/* Header Logos */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <FishcakeLogo />
          <span className="text-white/60 text-xl font-light">×</span>
          <AIWeb3Logo />
        </div>
        
        {/* Main Title */}
        <div className="text-center mb-4">
          <h1 className="text-2xl font-bold mb-2">
            <span className="text-white">AI</span>
            <span className="text-white/60 mx-2">×</span>
            <span className="text-primary text-glow-green">Web3</span>
            <span className="text-white ml-2">EventFi Builders</span>
          </h1>
          <p className="text-white/70 text-sm leading-relaxed">
            Building the next generation of<br />
            <span className="text-primary">Multi-Chain EventFi Infrastructure</span> & Web3 UX
          </p>
        </div>
        
        {/* Hero Text */}
        <div className="text-center mb-6 py-4">
          <h2 className="font-display text-3xl font-bold text-white text-glow-white leading-tight mb-1">
            From <span className="text-primary text-glow-green">UI</span> to <span className="text-primary text-glow-green">Multi-Chain</span>
          </h2>
          <h3 className="font-display text-xl text-white/80">
            Build EventFi End-to-End
          </h3>
        </div>
        
        {/* Section Divider */}
        <div className="section-divider mb-6" />
        
        {/* Track 1: Multi-Chain EventFi */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">🔗</span>
            <div>
              <h4 className="text-white font-semibold text-base">Multi-Chain</h4>
              <p className="text-primary text-sm font-medium">EventFi Innovation Track</p>
            </div>
          </div>
          
          <ul className="space-y-1.5 mb-3">
            <BulletPoint>Build multi-chain EventFi infrastructure</BulletPoint>
            <BulletPoint>One-click wallet onboarding (EVM)</BulletPoint>
            <BulletPoint>USDT / USDC based on-chain events</BulletPoint>
            <BulletPoint>Cross-chain ready architecture for FCC</BulletPoint>
          </ul>
          
          <div className="flex flex-wrap gap-1.5 mb-3">
            <ChainBadge icon="◆" name="Ethereum" />
            <ChainBadge icon="◇" name="BSC" />
            <ChainBadge icon="🔴" name="Base" />
            <ChainBadge icon="◎" name="Arbitrum" />
            <ChainBadge icon="🔗" name="Dapplink" />
          </div>
          
          <div className="prize-badge">
            <span>🏆</span>
            <span className="text-white/70">Prize Pool:</span>
            <span className="text-primary font-bold">1500 USDT</span>
          </div>
        </div>
        
        {/* Section Divider */}
        <div className="section-divider mb-6" />
        
        {/* Track 2: Web UI/UX */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">🎨</span>
            <div>
              <h4 className="text-white font-semibold text-base">Web UI / UX</h4>
              <p className="text-banner-pink text-sm font-medium">Design Track</p>
            </div>
          </div>
          
          <ul className="space-y-1.5 mb-3">
            <BulletPoint>Design the face of Web3 EventFi</BulletPoint>
            <BulletPoint>Improve fishcake.org & <span className="font-semibold">fishcake.io</span></BulletPoint>
            <BulletPoint>Mobile + desktop responsive UX</BulletPoint>
            <BulletPoint>Token / NFT / Event interaction design</BulletPoint>
          </ul>
          
          <div className="prize-badge">
            <span>🎁</span>
            <span className="text-white/70">Prize Pool:</span>
            <span className="text-banner-pink font-bold">200 USDT</span>
          </div>
        </div>
        
        {/* Section Divider */}
        <div className="section-divider mb-6" />
        
        {/* Hack the Future */}
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-2xl">🚀</span>
            <h4 className="font-display text-xl font-bold text-white">
              Hack the Future of EventFi
            </h4>
          </div>
          <p className="text-white/70 text-sm">
            Build real products · Ship on-chain · <span className="font-semibold text-white">Scale across chains</span>
          </p>
        </div>
        
        {/* Footer - On-Site Bonus */}
        <div className="mt-auto">
          <div className="footer-gradient rounded-lg p-4 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-1.5 mb-1">
                <span className="text-lg">🎁</span>
                <span className="text-banner-dark font-bold text-sm">On-Site Check-In Bonus</span>
              </div>
              <p className="text-banner-dark text-xs">
                Scan QR → <span className="font-bold text-lg">Get 30 FCC</span>
              </p>
              <p className="text-banner-dark/70 text-xs">Limited to 200 attendees</p>
            </div>
            
            {/* QR Code */}
            <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center p-1">
              <svg viewBox="0 0 21 21" className="w-full h-full">
                <rect fill="white" width="21" height="21"/>
                <path d="M0 0h7v7H0zM14 0h7v7h-7zM0 14h7v7H0zM2 2h3v3H2zM16 2h3v3h-3zM2 16h3v3H2zM8 0h1v2H8zM10 0h1v1h-1zM12 0h1v2h-1zM8 3h1v1H8zM10 3h2v1h-2zM8 5h3v1H8zM12 5h1v1h-1zM0 8h2v1H0zM3 8h2v1H3zM6 8h1v1H6zM8 8h2v1H8zM11 8h1v1h-1zM13 8h1v1h-1zM15 8h1v1h-1zM17 8h2v1h-2zM20 8h1v1h-1zM0 10h1v1H0zM2 10h1v1H2zM4 10h2v1H4zM8 10h1v2H8zM10 10h1v1h-1zM12 10h3v1h-3zM16 10h1v1h-1zM18 10h3v1h-3zM0 12h1v1H0zM3 12h3v1H3zM10 12h1v1h-1zM12 12h1v1h-1zM14 12h3v1h-3zM18 12h1v1h-1zM20 12h1v1h-1zM8 14h1v1H8zM10 14h2v1h-2zM14 14h1v1h-1zM16 14h2v1h-2zM19 14h2v1h-2zM8 16h2v1H8zM11 16h1v1h-1zM14 16h1v2h-1zM16 16h1v1h-1zM18 16h1v3h-1zM20 16h1v1h-1zM8 18h2v1H8zM11 18h2v1h-2zM16 18h1v1h-1zM20 18h1v1h-1zM8 20h1v1H8zM10 20h4v1h-4zM15 20h2v1h-2zM19 20h2v1h-2z" fill="hsl(120, 15%, 3%)"/>
              </svg>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default HackathonBanner;
