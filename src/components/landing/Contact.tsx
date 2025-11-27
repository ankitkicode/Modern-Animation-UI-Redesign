import { motion } from "motion/react";
import { Mail, Globe } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-32 container mx-auto px-6 bg-[#131218]">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           className="mb-16"
        >
          <h2 className="text-5xl font-semibold text-white mb-4 tracking-widest">Contact Us</h2>
          <p className="text-xl text-white/60 font-light">
            We're here to help. Reach out with any questions, feedback, or partnership inquiries.
          </p>
        </motion.div>

        <form className="flex flex-col gap-8 mb-16">
          <Input placeholder="Full Name" />
          <Input placeholder="Email id" type="email" />
          <Input placeholder="Mobile Number" type="tel" />
          <textarea 
            placeholder="Type message here.." 
            className="w-full bg-[rgba(202,200,255,0.1)] text-white p-6 rounded-3xl border border-transparent focus:border-[#b170e6] outline-none transition-colors resize-none h-40 placeholder:text-white/50 text-center"
          />

          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full md:w-auto md:self-center px-16 py-4 bg-gradient-to-r from-[rgba(216,45,168,0.8)] to-[#6919ab] rounded-full text-white text-xl font-semibold tracking-widest shadow-lg hover:shadow-[#d82da8]/50 transition-shadow"
          >
            Submit
          </motion.button>
        </form>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-t border-white/10 pt-16">
           <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#6919AB] to-[#D82DA8] flex items-center justify-center">
                 <Mail className="text-white" />
              </div>
              <span className="text-white/80 text-xl tracking-widest">NftGo@gmail.com</span>
           </div>
           <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#6919AB] to-[#D82DA8] flex items-center justify-center">
                 <Globe className="text-white" />
              </div>
              <span className="text-white/80 text-xl tracking-widest">www.NftGo.com</span>
           </div>
        </div>
      </div>
    </section>
  );
}

function Input({ placeholder, type = "text" }: { placeholder: string, type?: string }) {
  return (
    <input 
      type={type}
      placeholder={placeholder}
      className="w-full bg-[rgba(202,200,255,0.1)] text-white p-6 rounded-full border border-transparent focus:border-[#b170e6] outline-none transition-colors placeholder:text-white/50 text-center h-16"
    />
  )
}
