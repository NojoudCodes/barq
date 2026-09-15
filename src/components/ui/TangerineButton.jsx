
export default function TangerineButton({ text, href }) {
  return (
    <a 
      href={href}
      className="bg-tangerine text-white border-0 py-3 px-6 rounded-full 
      font-semibold text-[15px] cursor-pointer transition-[transform,box-shadow] 
      duration-200 shadow-[0_6px_20px_rgba(255,122,26,0.25)]"
    >
     { text }
    </a>
  )
}
