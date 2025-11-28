import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Sidebar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: "دروس", path: "/courses" },
    { label: "تمارين", path: "/exercises" },
    { label: "امتحانات", path: "/exams" },
    { label: "اتصل بنا", path: "/contact" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Mobile Menu Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed left-4 top-4 z-40 md:hidden p-2 bg-white rounded-lg shadow-md border border-gray-300"
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 right-0 h-screen w-56 bg-gray-50 shadow-lg z-30 flex flex-col justify-between transition-transform duration-300 md:translate-x-0 border-l border-gray-200",
          isOpen ? "translate-x-0" : "translate-x-full md:translate-x-0",
        )}
      >
        {/* Navigation Links */}
        <nav className="flex flex-col py-8 px-6 space-y-4">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={cn(
                "text-lg font-semibold px-4 py-2 rounded transition-colors",
                isActive(item.path)
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-gray-200",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Professor Space Button */}
        <div className="px-6 py-8 border-t border-gray-300">
          <Link
            to="/professor-portal"
            onClick={() => setIsOpen(false)}
            className={cn(
              "block text-center font-semibold py-3 px-4 rounded transition-colors text-lg",
              isActive("/professor-portal")
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300",
            )}
          >
            فضاء الأستاذ
          </Link>
        </div>
      </aside>
    </>
  );
}
