import bannerImage from "@/assets/banner-original.png";

const HackathonBanner = () => {
  return (
    <div className="w-full max-w-[500px] mx-auto">
      <img 
        src={bannerImage} 
        alt="AI × Web3 EventFi Builders Hackathon - Fishcake × AIWEB3 Shenzhen"
        className="w-full h-auto block rounded-lg shadow-2xl"
      />
    </div>
  );
};

export default HackathonBanner;
