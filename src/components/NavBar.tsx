import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "الرئيسية", end: true },
  { to: "/alphabet", label: "الحروف" },
  { to: "/vocabulary", label: "المفردات" },
  { to: "/grammar", label: "القواعد" },
  { to: "/dictionary", label: "القاموس" },
  { to: "/sources", label: "المصادر" },
];

export function NavBar() {
  return (
    <nav className="sticky top-0 z-10 border-b border-stone-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-3xl items-center gap-1 overflow-x-auto px-4 py-3 text-sm">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              `shrink-0 rounded-full px-3 py-1.5 transition-colors ${
                isActive ? "bg-amber-700 text-white" : "text-stone-600 hover:bg-stone-100"
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
