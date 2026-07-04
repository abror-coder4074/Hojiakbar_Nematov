import React from "react";
import {
  Target,
  BarChart3,
  Users,
  Rocket,
  ChevronRight,
} from "lucide-react";

const services = [
  {
    icon: Target,
    title: "Meta Ads",
    desc: "Facebook va Instagram reklamalarini professional boshqarish.",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: Rocket,
    title: "Lead Generation",
    desc: "Biznesingiz uchun sifatli va arzon lidlar olib kelish.",
    color: "bg-violet-50 text-violet-600",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    desc: "Har bir reklama natijasini tahlil qilish va optimallashtirish.",
    color: "bg-orange-50 text-orange-600",
  },
  {
    icon: Users,
    title: "Retargeting",
    desc: "Sotib olmagan mijozlarni qayta reklama orqali qaytarish.",
    color: "bg-emerald-50 text-emerald-600",
  },
];

export default function Services() {
  return (
    <section className="mt-14">

      {/* Title */}
      <div className="text-center">

        <span className="text-xs font-bold uppercase tracking-[4px] text-blue-600">
          Services
        </span>

        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
          Men nima qilaman?
        </h2>

        <p className="mt-3 text-sm leading-7 text-slate-500 px-5">
          Biznesingizni reklama orqali o'stirish uchun
          kerak bo'lgan barcha xizmatlarni taqdim etaman.
        </p>

      </div>

      {/* Cards */}
      <div className="mt-8 space-y-4">

        {services.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="group rounded-3xl bg-white border border-slate-200 p-5 shadow-sm active:scale-[0.98] transition-all"
            >
              <div className="flex items-start">

                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center ${item.color}`}
                >
                  <Icon size={26} />
                </div>

                {/* Text */}
                <div className="ml-4 flex-1">

                  <h3 className="text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {item.desc}
                  </p>

                </div>

                {/* Arrow */}
                <ChevronRight
                  size={20}
                  className="text-slate-300 mt-2"
                />

              </div>
            </div>
          );
        })}

      </div>

    </section>
  );
}