import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import imgGeminiGeneratedImagePmbve9Pmbve9PmbvRemovebgPreview1 from "figma:asset/f707dca7b78815101aeb94b44aaffed77dc48228.png";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = ["Home", "About Us", "NFT", "Contact"];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-[#131218]/80 backdrop-blur-md md:px-12 lg:px-20">
      <div className="flex items-center gap-2">
        <img
          src={imgGeminiGeneratedImagePmbve9Pmbve9PmbvRemovebgPreview1}
          alt="Logo"
          className="h-12 object-contain"
        />
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-8">
        <div className="flex gap-8 text-white/80">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(" ", "-")}`}
              className="hover:text-white transition-colors font-medium"
            >
              {link}
            </a>
          ))}
        </div>
        <div className="flex gap-4">
          <button className="px-6 py-2 rounded-full border border-[#b170e6] text-white hover:bg-[#b170e6]/10 transition-colors">
            Login
          </button>
          <button className="px-6 py-2 rounded-full bg-gradient-to-r from-[rgba(216,45,168,0.8)] to-[#6919ab] text-white hover:opacity-90 transition-opacity">
            Get Started
          </button>
        </div>
      </div>

      {/* Mobile Menu Toggle */}
      <div className="md:hidden">
        <button onClick={() => setIsOpen(!isOpen)} className="text-white">
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-[#131218] border-b border-white/10 p-6 flex flex-col gap-4 md:hidden"
        >
          {links.map((link) => (
            <a
              key={link}
              href="#"
              className="text-white/80 hover:text-white text-lg font-medium"
              onClick={() => setIsOpen(false)}
            >
              {link}
            </a>
          ))}
          <div className="flex flex-col gap-4 mt-4">
            <button className="w-full px-6 py-3 rounded-full border border-[#b170e6] text-white">
              Login
            </button>
            <button className="w-full px-6 py-3 rounded-full bg-gradient-to-r from-[rgba(216,45,168,0.8)] to-[#6919ab] text-white">
              Get Started
            </button>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
