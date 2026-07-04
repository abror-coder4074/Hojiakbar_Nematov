import React from "react";
import {
  CheckCircle2,
  Clock3,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";

const benefits = [
  {
    icon: TrendingUp,
    title: "Natijaga yo'naltirilgan",
    desc: "Asosiy maqsad — ko'proq mijoz va savdo.",
    color: "text-blue-600 bg-blue-50",
  },
  {
    icon: Clock3,
    title: "Doimiy optimizatsiya",
    desc: "Reklamalar muntazam kuzatilib yaxshilanadi.",
    color: "text-orange-600 bg-orange-50",
  },
  {
    icon: ShieldCheck,
    title: "Shaffof hisobot",
    desc: "Har bir xarajat va natija aniq ko'rsatiladi.",
    color: "text-emerald-600 bg-emerald-50",
  },
  {
    icon: CheckCircle2,
    title: "Individual strategiya",
    desc: "Har bir biznes uchun alohida reja tuziladi.",
    color: "text-violet-600 bg-violet-50",
  },
];

export default function WhyChooseMe() {
  return (
    <section className="mt-14">

      <div className="text-center">

        <span className="text-xs font-bold uppercase tracking-[4px] text-blue-600">
          Why Me
        </span>

        <h2 className="mt-3 text-3xl font-extrabold text-slate-900 tracking-tight">
          Nega aynan men?
        </h2>

        <p className="mt-3 text-sm text-slate-500 leading-7">
          Reklamani shunchaki ishga tushirmayman.
          Natija beradigan tizim yarataman.
        </p>

      </div>

      <div className="mt-8 space-y-4">

        {benefits.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start gap-4">

                <div
                  className={`h-12 w-12 rounded-2xl flex items-center justify-center ${item.color}`}
                >
                  <Icon size={24} />
                </div>

                <div>

                  <h3 className="font-bold text-slate-900 text-lg">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {item.desc}
                  </p>

                </div>

              </div>
            </div>
          );
        })}

      </div>

    </section>
  );
}