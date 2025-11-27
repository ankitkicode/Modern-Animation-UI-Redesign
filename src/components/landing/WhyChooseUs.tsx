import { motion } from "motion/react";

export function WhyChooseUs() {
  const features = [
    {
      title: "Exclusive Creations",
      description: "Ownership on the Blockchain Support Emerging Artists",
    },
    {
      title: "Exclusive Creations",
      description: "Ownership on the Blockchain Support Emerging Artists",
    },
    {
      title: "Exclusive Creations",
      description: "Ownership on the Blockchain Support Emerging Artists",
    },
  ];

  const stats = [
    { number: "42", label: "Rare Experiences" },
    { number: "204", label: "Complete Project" },
    { number: "24M", label: "Download" },
    { number: "112", label: "Projects Completed" },
  ];

  return (
    <section id="about-us" className="py-32 container mx-auto px-6 bg-[#131218]">
      <div className="mb-24">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-bold text-white mb-16"
        >
          Some reasons to <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d82da8] to-[#b170e6]">Choose Us</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32">
          {features.map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="flex flex-col gap-4"
            >
              <h3 className="text-3xl font-semibold text-white">{feature.title}</h3>
              <p className="text-xl text-white/60 font-medium leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1, type: "spring" }}
              className="flex flex-col items-center"
            >
              <h3 className="text-6xl md:text-8xl font-medium text-transparent bg-clip-text bg-gradient-to-b from-[rgba(216,45,168,0.8)] to-[#6919ab] mb-4">
                {stat.number}
              </h3>
              <p className="text-xl text-white font-normal">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
