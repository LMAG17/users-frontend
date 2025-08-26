import { Home, LogOut, Menu, UserPlus, X, Building } from "lucide-react";
import { useState } from "react";
import { Link, Outlet, useLocation } from "react-router";
import { useAppDispatch, useAppSelector } from "../redux";
import { logoutAction } from "../redux/slices/AuthSlice";
import {
  userHasWriteCompanyPermissions,
  userHasWritePermissions,
} from "../utils/permissions";
import LogoWytech from "../assets/wytech.svg";

export default function Layout() {
  const { user } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const menuItems = [
    { label: "Inicio", path: "/", icon: <Home size={20} /> },
    ...(userHasWritePermissions(user)
      ? [
          {
            label: "Crear usuario",
            path: "/create-user",
            icon: <UserPlus size={20} />,
          },
        ]
      : []),
    ...(userHasWriteCompanyPermissions(user)
      ? [
          {
            label: "Crear empresa",
            path: "/create-company",
            icon: <Building size={20} />,
          },
        ]
      : []),
  ];

  const onLogout = () => {
    dispatch(logoutAction());
  };

  return (
    <div className="flex h-screen">
      <button
        className="md:hidden p-3 text-gray-700 fixed top-2 left-2 z-50"
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>

      <div
        className={`fixed md:static top-0 left-0 h-full w-64 bg-gradient-to-b from-[#5bb5dc] to-[#3f66a7] text-white shadow-lg transform transition-transform duration-300 z-40
        ${open ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        <div className="flex flex-col items-center py-6 border-b border-white/20">
          <img src={LogoWytech} alt="Wytech" className="w-40 h-40 " />
          <h2 className="mt-3 font-semibold">{user?.name}</h2>
        </div>
        <nav className="mt-6">
          <ul>
            {menuItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`px-6 py-3 flex items-center gap-3 hover:bg-white/10 cursor-pointer transition-colors ${
                    location.pathname === item.path ? "bg-white/20" : ""
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="place-self-end" onClick={onLogout}>
          <p
            className={`px-6 py-3 flex items-center gap-3 hover:bg-white/10 cursor-pointer transition-colors`}
          >
            <LogOut size={20} />
            Cerrar sesión
          </p>
        </div>
      </div>

      <main className="flex-1 p-6 bg-gray-50 min-h-screen">
        <Outlet />
      </main>
    </div>
  );
}
