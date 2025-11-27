import { motion } from "motion/react";
import { ArrowRight, ArrowLeft } from "lucide-react";
import imgView3DVideoGameController1 from "figma:asset/31e8666b6863cded3a414d9ab3dc2664aff77750.png";
import imgView3DVideoGameController2 from "figma:asset/b963ecb0b4766579c8b00a455ff7e7e1b3f36656.png";
import imgCyberpunkBitcoinIllustration3 from "figma:asset/799e84221d77890c59d7d8848a6d67f7cfb45272.png";
import imgEllipse6 from "figma:asset/1ff809a956c6498e6b3ae7eb1210e62920a1ca63.png";

const NFTCard = ({ image, title, avatar, owner, bid, delay }: { image: string, title: string, avatar: string, owner: string, bid: string, delay: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5, delay }}
    className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-sm hover:border-[#d82da8]/50 transition-all group"
  >
    <div className="flex items-center gap-3 mb-4">
      <img src={avatar} alt={owner} className="w-12 h-12 rounded-full border-2 border-white/10" />
      <div>
        <p className="text-xs text-white/60 font-semibold tracking-wider">OWNED BY</p>
        <p className="text-white font-light">{owner}</p>
      </div>
    </div>
    
    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4">
      <img src={image} alt={title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
    </div>

    <h3 className="text-xl font-bold text-white mb-4">{title}</h3>

    <div className="flex justify-between items-end">
      <div>
        <p className="text-xs text-white/60 font-medium mb-1">Highest Bid</p>
        <p className="text-lg font-semibold text-white">{bid}</p>
      </div>
      <button className="px-6 py-2 rounded-full bg-gradient-to-r from-[rgba(216,45,168,0.8)] to-[#6919ab] text-white font-medium text-sm hover:shadow-[0_0_20px_rgba(216,45,168,0.4)] transition-shadow">
        Auction
      </button>
    </div>
  </motion.div>
);

export function ExploreNFTs() {
  const nfts = [
    {
      image: imgView3DVideoGameController1,
      title: "ToadsstudioBolt #56",
      avatar: imgEllipse6,
      owner: "Jackob Joms",
      bid: "6.42 ETH",
    },
    {
      image: imgView3DVideoGameController2,
      title: "ToadsstudioBolt #57",
      avatar: imgEllipse6,
      owner: "Jackob Joms",
      bid: "6.42 ETH",
    },
    {
      image: imgCyberpunkBitcoinIllustration3,
      title: "ToadsstudioBolt #58",
      avatar: imgEllipse6,
      owner: "Jackob Joms",
      bid: "6.42 ETH",
    },
  ];

  return (
    <section id="nft" className="py-20 container mx-auto px-6 bg-[#131218]">
      <div className="flex items-end justify-between mb-16">
        <h2 className="text-5xl md:text-7xl font-black text-white">
          Explore <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6919ab] to-[#f73ec3]">NFTs</span>
        </h2>
        <div className="flex gap-4">
           <button className="p-4 rounded-full border border-white/10 text-white hover:bg-white/10 transition-colors">
             <ArrowLeft />
           </button>
           <button className="p-4 rounded-full bg-gradient-to-r from-[#6919AB] to-[#D82DA8] text-white hover:shadow-lg transition-shadow">
             <ArrowRight />
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {nfts.map((nft, i) => (
          <NFTCard key={i} {...nft} delay={i * 0.1} />
        ))}
      </div>
    </section>
  );
}
