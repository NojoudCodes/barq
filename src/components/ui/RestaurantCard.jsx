import { FaStar } from "react-icons/fa";

export default function RestaurantCard({ icon: Icon, title, desc, rating, time }) {
  return (
   <div className="card bg-base-100 w-72 shadow-lg">
    <figure>
      <div className="bg-green-900 h-40 w-100"></div>
    </figure>
    <div className="card-body bg-cards">
      <h2 className="font-extrabold text-xl">{title}</h2>
      <p className="text-paragraph mb-2">{desc}</p>
      <div className="card-actions justify-between">
        <div className="flex items-center gap-2">
          <FaStar
            size={18} 
            className="text-orange-400 font-semibold"
          />
          {rating}
        </div>
        <div className="flex items-center">
          <Icon className="inline-block h-5 w-5 stroke-current text-gray-400" />
          <p className="text-gray-400 font-semibold">{time}</p>
        </div>
      </div>
    </div>
  </div>
  )
}
