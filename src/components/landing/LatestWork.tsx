import { motion } from "motion/react";
import { useState } from "react";
import imgCyberpunkBitcoinIllustration1 from "figma:asset/7458e0b43cb3410c9c9dbe87b0302b0beb3043ec.png";
import imgFrame35 from "figma:asset/86a73e54dca52940722b33c53a733f38a679da5b.png";
import imgFrame36 from "figma:asset/27762918eade10600119348fab9c726d8c260ba4.png";
import imgCyberpunkBitcoinIllustration2 from "figma:asset/cc1324c375cc6d7bca7143a35f2c1cdd46697067.png";

export function LatestWork() {
  const categories = [
    "Digital Art",
    "Gaming Assets",
    "Collectibles",
    "Virtual Real Estate",
    "Photography",
  ];

  const [activeCategory, setActiveCategory] = useState("Digital Art");

  return (
    <section className="py-20 container mx-auto px-6 bg-[#131218]">
      <div className="text-center mb-16">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-semibold text-white mb-12"
        >
          Our Latest Work
        </motion.h2>

        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((category, i) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-8 py-3 rounded-full border transition-all ${
                activeCategory === category
                  ? "border-[#b170e6] bg-[#b170e6]/10 text-white"
                  : "border-white/20 text-white/70 hover:border-white/50"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex flex-col gap-8">
           <WorkItem src={imgCyberpunkBitcoinIllustration1} delay={0.1} />
           <WorkItem src={imgFrame36} delay={0.3} />
        </div>
        <div className="flex flex-col gap-8 mt-0 md:mt-16">
           <WorkItem src={imgFrame35} delay={0.2} />
           <WorkItem src={imgCyberpunkBitcoinIllustration2} delay={0.4} />
        </div>
      </div>
    </section>
  );
}

function WorkItem({ src, delay }: { src: string, delay: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.5 }}
      className="relative rounded-3xl overflow-hidden group cursor-pointer"
    >
      <img src={src} alt="Work" className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110" />
      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
        <button className="px-8 py-3 bg-white text-black rounded-full font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform">
          View Project
        </button>
      </div>
    </motion.div>
  )
}
