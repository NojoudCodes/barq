export default function StepsCard({ number, title, desc}) {
  return (
    <div className="card bg-cards py-5 w-full rounded-2xl">
      <div className="card-body">
        <h6 className="card-text text-2xl text-sage font-semibold">{number}</h6>
        <h2 className="card-title text-2xl font-extrabold">{title}</h2>
        <p className="card-desc text-paragraph">{desc}</p>
      </div>
    </div>
  )
}
