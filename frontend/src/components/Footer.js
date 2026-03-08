import { useState } from "react";
import { Facebook, Instagram, Youtube } from "lucide-react";
import FAQModal from "./FAQModal";

export default function Footer(){

  const [faqOpen,setFaqOpen] = useState(false);

  return (
    <footer className="border-t border-white/10 bg-black pb-16 md:pb-0">

      <div className="max-w-6xl mx-auto px-4 h-8 flex items-center justify-between text-xs text-zinc-400">

        <button
          onClick={()=>setFaqOpen(true)}
          className="hover:text-white transition"
        >
          GYIK
        </button>

        <span className="text-[11px] text-zinc-500">
          © 2026 Tuning Találkozó
        </span>

        <div className="flex items-center gap-4">

          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition">
            <Facebook size={14}/>
          </a>

          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 transition">
            <Instagram size={14}/>
          </a>

          <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
            TikTok
          </a>

          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-red-500 transition">
            <Youtube size={14}/>
          </a>

        </div>

      </div>

      <FAQModal open={faqOpen} onClose={()=>setFaqOpen(false)} />

    </footer>
  );
}