import Sidebar from "./Sidebar";
import { ReactNode } from "react";
import { Link } from "react-router-dom";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="flex flex-row-reverse min-h-screen bg-white" dir="rtl">
      {/* Sidebar - positioned on the right */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 w-full flex flex-col">
        {/* Page Content */}
        <div className="flex-1">{children}</div>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-10 border-t border-gray-800 mt-12">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div>
                <h3 className="text-xl font-bold mb-4">
                  منصة التربية الإسلامية
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  منصة تعليمية متخصصة في مادة التربية الإسلامية للنظام التعليمي
                  المغربي
                </p>
              </div>
              <div>
                <h4 className="text-lg font-bold mb-4">روابط سريعة</h4>
                <ul className="space-y-2 text-gray-400">
                  <li>
                    <Link to="/courses" className="hover:text-white transition">
                      دروس
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/exercises"
                      className="hover:text-white transition"
                    >
                      تمارين
                    </Link>
                  </li>
                  <li>
                    <Link to="/exams" className="hover:text-white transition">
                      امتحانات
                    </Link>
                  </li>
                  <li>
                    <Link to="/contact" className="hover:text-white transition">
                      اتصل بنا
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-bold mb-4">الأستاذ</h4>
                <ul className="space-y-2 text-gray-400">
                  <li>
                    <Link
                      to="/professor-portal"
                      className="hover:text-white transition"
                    >
                      فضاء الأستاذ
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
              <p>© منصة التربية الإسلامية – جميع الحقوق محفوظة</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
