import { Send } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#1c0c2d] rounded-t-[64px] pt-20 pb-10 mt-20 relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-20">
        <div className="flex flex-col lg:flex-row justify-between gap-20">
          {/* Brand & Subscribe */}
          <div className="max-w-md">
             <h3 className="text-3xl font-semibold text-white mb-4">NFT Go</h3>
             <p className="text-white/70 font-light mb-12 leading-relaxed">
               Your gateway to rare digital collectibles, blockchain-powered ownership
             </p>

             <div className="space-y-4">
               <h4 className="text-2xl text-white font-medium">SUBSCRIBE</h4>
               <div className="relative">
                 <input 
                   type="email" 
                   placeholder="Enter your Email" 
                   className="w-full h-16 pl-6 pr-20 rounded-xl bg-white text-[#1f194f] placeholder:text-[#1f194f]/60 outline-none"
                 />
                 <button className="absolute top-0 right-0 bottom-0 w-20 bg-gradient-to-b from-[#6919ab] to-[#d82da8] rounded-r-xl flex items-center justify-center hover:opacity-90 transition-opacity">
                   <Send className="text-white" />
                 </button>
               </div>
             </div>
          </div>

          {/* Links */}
          <div className="flex gap-20">
            <div>
              <h4 className="text-xl text-white font-medium mb-8">USEFUL LINKS</h4>
              <ul className="space-y-6 text-white/80 font-light">
                <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl text-white font-medium mb-8">FOLLOW US</h4>
              <ul className="space-y-6 text-white/80 font-light">
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Location</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-10 border-t border-white/10 text-center">
          <p className="text-white/60 font-light">© 2025 NFT Go. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
