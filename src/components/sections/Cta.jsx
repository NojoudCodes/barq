import StatsCard from "../ui/StatsCard";

import { IoTimerOutline } from "react-icons/io5";
import { SlPeople } from "react-icons/sl";
import { FaOpencart, FaStore } from "react-icons/fa";

export default function Cta() {
  const ctas = [
    {
      id: 1,
      icon: IoTimerOutline,
      title: "التوصيل",
      value: "25",
      desc: "دقيقة متوسط التوصيل",
      color: "text-secondary",
    },
    {
      id: 2,
      icon: SlPeople,
      title: "شريك",
      value: "500",
      desc: "متجر ومطعم شريك",
      color: "text-accent",
    },
    {
      id: 3,
      icon: FaStore,
      title: "مدينة",
      value: "12",
      desc: "مدينة نغطيها",
      color: "text-error",
    },
    {
      id: 4,
      icon: FaOpencart,
      title: "طلب",
      value: "200k",
      desc: "طلب يوصل شهريًا",
      color: "text-primary",
    }
  ]
  return (
    <section className="my-16 border-t border-b border-borders py-12 sm:my-20 sm:py-16 lg:my-28 lg:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:gap-8 lg:px-10">
        {ctas.map(cta => (
          <StatsCard
            key={cta.id}
            icon={cta.icon}
            title={cta.title}
            value={cta.value}
            desc={cta.desc}
            color={cta.color}
          />
        ))}
      </div>
    </section>
  )
}
