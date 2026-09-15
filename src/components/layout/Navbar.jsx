import TangerineButton from "../ui/TangerineButton";

export default function Navbar() {
  const links = [
    {
      id: 1,
      linkLabel: " كيف يعمل",
      path: "#howitworks"
    },
    {
      id: 2,
      linkLabel: "المطاعم",
      path: "#restaurants"
    },
    {
      id: 3,
      linkLabel: "حمل التطبيق",
      path: "#downloadapp"
    }
  ]
  return (
    <nav className="navbar bg-background px-10">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
              {links.map(link => (
              <li key={link.id}>
                <a href={link.path}>{link.linkLabel}</a>
              </li>
              ))}
          </ul>
        </div>
        <a className="btn btn-ghost text-xl text-primary-mark">برق</a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          {links.map(link => (
              <li key={link.id}>
                <a href={link.path}>{link.linkLabel}</a>
              </li>
            ))}
        </ul>
      </div>
      <div className="navbar-end">
        <TangerineButton 
          href="#downloadapp"
          text="اطلب الآن"
        />
      </div>
    </nav>
  )
}
