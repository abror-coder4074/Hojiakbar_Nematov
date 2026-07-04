import React from "react";
import {
  ArrowRight,
  Send,
  MessageCircle,
  BadgeCheck,
} from "lucide-react";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import odom from "../../public/photo.jpg"

export default function Hero() {
  return (
    <section className="pt-8">

      {/* Status */}
      <div className="flex justify-center">
        <div className="flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-100 px-4 py-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>

          <span className="text-xs font-semibold text-emerald-700 tracking-wide">
            Available for new projects
          </span>
        </div>
      </div>

      {/* Avatar */}
      <div className="mt-7 flex justify-center">
        <div className="relative">

          <div className="absolute -inset-2 rounded-full bg-blue-500/10 blur-xl"></div>

          <img
            src={odom}
            alt="Avatar"
            className="relative h-32 w-32 rounded-full object-cover border-[5px] border-white shadow-xl"
          />

          <div className="absolute bottom-2 right-2 h-6 w-6 rounded-full border-4 border-white bg-emerald-500"></div>
        </div>
      </div>

      {/* Name */}
      <div className="mt-6 text-center">

        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Hojiakbar Nematov
        </h1>

        <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2">

          <BadgeCheck
            size={16}
            className="text-blue-600"
          />

          <span className="text-sm font-semibold text-blue-700">
            Performance Marketing
          </span>

        </div>

        <p className="mt-5 text-[15px] leading-7 text-slate-600 px-3">
          Biznesingizni ma'lumotlarga asoslangan reklama strategiyalari orqali rivojlantiraman.

Meta (Facebook & Instagram) reklamalari yordamida sifatli mijozlar oqimini oshirish, reklama xarajatlarini optimallashtirish va savdoni ko'paytirishga e'tibor qarataman.
          <span className="font-semibold text-slate-900">
            {" "}ko'proq mijoz, ko'proq savdo.
          </span>
        </p>

      </div>

      

      {/* CTA */}
      <div className="mt-8 space-y-3">

        <a
          href="https://t.me/hojiakbar_dilshodovich"
          className="flex items-center justify-between rounded-2xl bg-[#229ED9] px-5 py-4 text-white font-semibold shadow-lg active:scale-95 transition-all"
        >

          <div className="flex items-center gap-3">
            <Send size={20} />
            Telegram orqali yozish
          </div>

          <ArrowRight size={18} />

        </a>

        <a
          href="https://www.facebook.com/share/1DRYvFNq43/"
          className="flex items-center justify-between rounded-2xl bg-[#2568d3] px-5 py-4 text-white font-semibold shadow-lg active:scale-95 transition-all"
        >

          <div className="flex items-center gap-3">
            <FaFacebook size={20} />
            Facebook sahifam
          </div>

          <ArrowRight size={18} />

        </a>

        <a
          href="https://youtube.com/@hojiakbar_nematovv?si=YAmj1fBm4bVMdAHY"
          className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-[#ff0000] via-[#FD1D1D] to-[#de5454] px-5 py-4 text-white font-semibold shadow-lg active:scale-95 transition-all"
        >

          <div className="flex items-center gap-3">
            <FaYoutube size={20} />
            YouTube sahifam
          </div>

          <ArrowRight size={18} />

        </a>

        <a
          href="https://t.me/nematovv_hojiakbar"
          className="flex items-center justify-between rounded-2xl bg-[#229ED9] px-5 py-4 text-white font-semibold shadow-lg active:scale-95 transition-all"
        >

          <div className="flex items-center gap-3">
            <Send size={20} />
            Telegram sahifam
          </div>

          <ArrowRight size={18} />

        </a>

      </div>

    </section>
  );
}