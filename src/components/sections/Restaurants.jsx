import RestaurantCard from '../ui/RestaurantCard'

import { IoTimerOutline } from "react-icons/io5";

export default function Restaurants() {
  const restaurants = [
    {
      id: 1,
      title: "مطبخ الأصايل",
      desc: "مأكولات شعبية",
      icon: IoTimerOutline,
      rating: "٤.٨",
      time: "٢٠ د",
    },
    {
      id: 2,
      title: "أخضر بويل",
      desc: "صحي وسلطات",
      icon: IoTimerOutline,
      rating: "٤.٧",
      time: "١٥ د",
    },
    {
      id: 3,
      title: "توست وقهوة",
      desc: "فطور وقهوة",
      icon: IoTimerOutline,
      rating: "٤.٩",
      time: "١٨ د",
    },
    {
      id: 4,
      title: "نار وفحم",
      desc: "مشاوي",
      icon: IoTimerOutline,
      rating: "٤.٥",
      time: "٢٨ د",
    }
  ]

  return (
    <section id='restaurants' className="mt-16 pb-12 sm:mt-20 sm:pb-16 lg:mt-28">
      <div className="mb-8 px-4 sm:px-6 lg:px-10">
        <h6 className="text-cta">الأكثر طلباً</h6>

        <h3 className="pt-4 pb-2 text-3xl font-extrabold leading-tight sm:text-4xl">
          مطاعم يحبها الناس قريبة منك
        </h3>
      </div>

      <div className="grid grid-cols-1 gap-5 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-10">
        {restaurants.map(restaurant => (
          <RestaurantCard
            key={restaurant.id}
            title={restaurant.title}
            desc={restaurant.desc}
            icon={restaurant.icon}
            rating={restaurant.rating}
            time={restaurant.time}
          />
        ))}
      </div>
    </section>
  )
}
