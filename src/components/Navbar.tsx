import { Link, useLocation } from "react-router-dom";

const links = [
  { to: "/", label: "Produtos" },
  { to: "/raw-materials", label: "Matérias-Primas" },
  { to: "/production", label: "Sugestão de Produção" },
];

export function Navbar() {
  const location = useLocation();

  return (
    <nav className="bg-slate-900 text-white px-6 py-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <span className="font-bold text-lg">🏭 Estoque Industrial</span>
        <div className="flex gap-6">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-medium transition-colors hover:text-slate-300 ${
                location.pathname === link.to
                  ? "text-white border-b-2 border-white pb-1"
                  : "text-slate-400"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
