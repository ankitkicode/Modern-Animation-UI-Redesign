import { motion } from "motion/react";
import imgCyberpunkBitcoinIllustration2 from "figma:asset/cc1324c375cc6d7bca7143a35f2c1cdd46697067.png";
import imgCyberpunkBitcoinIllustration3 from "figma:asset/799e84221d77890c59d7d8848a6d67f7cfb45272.png";
import imgCyberpunkBitcoinIllustration4 from "figma:asset/9f8a5da88ed2607ff34ab305a7f37de0ca3b9140.png";
import imgCyberpunkBitcoinIllustration1 from "figma:asset/7458e0b43cb3410c9c9dbe87b0302b0beb3043ec.png";

const FloatingCard = ({ src, className, delay = 0, rotate = 0 }: { src: string, className?: string, delay?: number, rotate?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay, ease: "easeOut" }}
    className={`absolute rounded-2xl overflow-hidden shadow-2xl border border-white/10 ${className}`}
    style={{ rotate: rotate }}
  >
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: delay * 2 }}
        className="w-full h-full"
      >
        <img src={src} alt="NFT Art" className="w-full h-full object-cover" />
      </motion.div>
  </motion.div>
);

export function Hero() {
  return (
    <section id="home" className="relative w-full min-h-[110vh] flex flex-col items-center justify-center pt-32 pb-20 overflow-hidden bg-[#131218]">
      {/* Background Blurs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
         <motion.div 
            animate={{ 
              x: [0, 50, 0],
              y: [0, 30, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[20%] left-[30%] w-[500px] h-[500px] bg-[#D82DA8] rounded-full mix-blend-screen filter blur-[150px] opacity-20" 
         />
         <motion.div 
            animate={{ 
              x: [0, -50, 0],
              y: [0, -30, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute top-[30%] right-[30%] w-[500px] h-[500px] bg-[#6919AB] rounded-full mix-blend-screen filter blur-[150px] opacity-20" 
         />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center max-w-4xl mt-20">
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight"
        >
          Discover the Future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d82da8] to-[#b170e6]">Digital Ownership</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl text-white/70 mb-12 max-w-2xl mx-auto"
        >
          Collect, trade, and showcase rare NFTs created by world-class artists and powered by next-gen blockchain technology.
        </motion.p>
      </div>

      {/* Fan Cards - Desktop visual representation */}
      <div className="relative w-full max-w-[1400px] h-[500px] mt-10 hidden md:block">
        {/* Center */}
        <FloatingCard 
           src={imgCyberpunkBitcoinIllustration1} 
           className="w-[220px] h-[300px] left-1/2 top-0 -translate-x-1/2 z-30" 
           rotate={0}
           delay={0.3} 
        />
        {/* Left 1 */}
        <FloatingCard 
           src={imgCyberpunkBitcoinIllustration4} 
           className="w-[200px] h-[280px] left-[30%] top-[50px] z-20" 
           rotate={-15}
           delay={0.4} 
        />
         {/* Left 2 */}
         <FloatingCard 
           src={imgCyberpunkBitcoinIllustration3} 
           className="w-[180px] h-[260px] left-[15%] top-[100px] z-10" 
           rotate={-30}
           delay={0.5} 
        />

         {/* Right 1 */}
         <FloatingCard 
           src={imgCyberpunkBitcoinIllustration4} 
           className="w-[200px] h-[280px] right-[30%] top-[50px] z-20" 
           rotate={15}
           delay={0.4} 
        />
         {/* Right 2 */}
         <FloatingCard 
           src={imgCyberpunkBitcoinIllustration2} 
           className="w-[180px] h-[260px] right-[15%] top-[100px] z-10" 
           rotate={30}
           delay={0.5} 
        />
      </div>

      {/* Mobile Cards - Simplified */}
      <div className="md:hidden flex overflow-x-auto gap-4 px-6 w-full pb-10 snap-x snap-mandatory no-scrollbar">
          {[imgCyberpunkBitcoinIllustration1, imgCyberpunkBitcoinIllustration4, imgCyberpunkBitcoinIllustration2].map((img, i) => (
              <div key={i} className="snap-center shrink-0 w-[200px] h-[280px] rounded-xl overflow-hidden">
                  <img src={img} className="w-full h-full object-cover" />
              </div>
          ))}
      </div>
    </section>
  );
}
