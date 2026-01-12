import bannerImage from "@/assets/hackathon-banner.png";

const HackathonBanner = () => {
  return (
    <div className="w-full max-w-[500px] mx-auto">
      <img 
        src={bannerImage} 
        alt="AI × Web3 EventFi Builders Hackathon - Fishcake × AIWEB3 - Multi-Chain EventFi Innovation Track and Web UI/UX Design Track"
        className="w-full h-auto block"
      />
    </div>
  );
};

export default HackathonBanner;
