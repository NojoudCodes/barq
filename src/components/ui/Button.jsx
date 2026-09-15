
export default function Button({ text, href }) {
  return (
    <a 
      href={href}
      className="hover:bg-black hover:text-white border py-3 px-6 rounded-full font-semibold text-[15px] cursor-pointer"
    >
     { text }
    </a>
  )
}
