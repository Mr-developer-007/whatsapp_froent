import axios from "axios";
import React, { useEffect, useState } from "react";
import { Outlet, useNavigate, useLocation, Link } from "react-router-dom";
import { base_url } from "../components/utils";
import {
  FiHome,
  FiMessageCircle,
  FiLogOut,
  FiMenu,
  FiX,
  FiLayout,
} from "react-icons/fi";

axios.defaults.withCredentials = true;

const AdminDashBoard = () => {
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const fetchAdmin = async () => {
    try {
      const response = await axios.get(
        `${base_url}/admin/auth/getadmin`
      );

      if (response.data.success) {
        setLoading(false);
      } else {
        navigate("/login", { replace: true });
      }
    } catch (error) {
      navigate("/login", { replace: true });
    }
  };

  useEffect(() => {
    fetchAdmin();
  }, []);

  const menuItems = [
    {
      name: "Home",
      path: "/",
      icon: <FiHome size={20} />,
    },
    {
      name: "WhatsApp",
      path: "/whatsapp",
      icon: <FiMessageCircle size={20} />,
    },
  ];

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-emerald-600 border-t-transparent" />
          <p className="text-sm font-medium tracking-widest text-slate-500">
            LOADING DASHBOARD...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-300 lg:static lg:translate-x-0
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >

        {/* Logo */}
        <div className="flex h-20 items-center justify-between border-b border-slate-100 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <FiLayout size={23} />
            </div>

            <div>
              <h1 className="text-lg font-bold text-slate-800">
                Admin Panel
              </h1>
              <p className="text-xs text-slate-400">
                Management Dashboard
              </p>
            </div>
          </div>

          <button
            onClick={() => setSidebarOpen(false)}
            className="text-slate-500 lg:hidden"
          >
            <FiX size={22} />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 px-4 py-7">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
            Main Menu
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const active =
                location.pathname === item.path;

              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all
                  ${
                    active
                      ? "bg-emerald-600 text-white shadow-lg shadow-emerald-600/20"
                      : "text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                  }`}
                >
                  {item.icon}
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom */}
        <div className="border-t border-slate-100 p-4">
          <button
            onClick={() => navigate("/login")}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-50"
          >
            <FiLogOut size={20} />
            Logout
          </button>

          <p className="mt-4 text-center text-xs text-slate-400">
            Admin Dashboard © 2026
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex min-w-0 flex-1 flex-col overflow-hidden">

        {/* Header */}
        <header className="flex h-20 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-5 md:px-8">

          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
            >
              <FiMenu size={23} />
            </button>

            <div>
              <h2 className="text-lg font-bold text-slate-800">
                {location.pathname === "/admin"
                  ? "Dashboard"
                  : "WhatsApp"}
              </h2>
              <p className="hidden text-xs text-slate-400 sm:block">
                Welcome to your admin workspace
              </p>
            </div>
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 font-bold text-emerald-700">
            A
          </div>
        </header>

        {/* Page Content */}
        <section className="flex-1 overflow-y-auto p-4 md:p-8">
          <Outlet />
        </section>

      </main>
    </div>
  );
};

export default AdminDashBoard;
