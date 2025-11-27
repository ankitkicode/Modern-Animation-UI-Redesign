import { motion } from "motion/react";
import imgScreenshot202511251541461 from "figma:asset/30b5d614be15db1a801d622e4962b7ace192c69a.png";
import imgScreenshot202511251547081 from "figma:asset/897194ea6cd9a6d2e4b788ab2984dacd69f606b0.png";
import { ArrowUpRight } from "lucide-react";

export function TrendingCrypto() {
  return (
    <section className="py-20 container mx-auto px-6 bg-[#131218]">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-5xl md:text-6xl font-bold text-white mb-20"
      >
        Trending Crypto
      </motion.h2>

      <div className="flex flex-col gap-20">
        {/* Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-6">
              Find Modern <br />
              Art on <span className="text-[#b170e6]">NFT</span> <br />
              Platforms
            </h3>
            <p className="text-xl text-white/70 font-light max-w-md">
              Invest in creativity that stands the test of time. Unparalleled access to the NFT space.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="rounded-3xl overflow-hidden relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#131218] to-transparent opacity-50 z-10" />
            <img src={imgScreenshot202511251541461} alt="Trending Art" className="w-full object-cover rounded-3xl" />
          </motion.div>
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             transition={{ duration: 0.8 }}
             className="order-2 lg:order-1 rounded-3xl overflow-hidden"
          >
             <img src={imgScreenshot202511251547081} alt="Crypto Dashboard" className="w-full object-cover rounded-3xl" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <div className="flex items-start justify-between mb-8">
               <h3 className="text-8xl md:text-9xl font-semibold text-white leading-none">100%</h3>
               <div className="bg-white/10 p-3 rounded-full hover:bg-white/20 transition-colors cursor-pointer">
                  <ArrowUpRight className="text-white w-8 h-8" />
               </div>
            </div>
            
            <p className="text-xl text-white/80 font-light leading-relaxed">
              Art in the age of blockchain transforms creativity through transparency, digital ownership, and decentralized innovation, empowering artists and collectors worldwide.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
