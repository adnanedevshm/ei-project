import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import Layout from "@/components/Layout";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <Layout>
      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
          <p className="text-2xl text-gray-600 mb-8">عذراً! الصفحة غير موجودة</p>
          <p className="text-gray-500 mb-8 text-lg">
            يبدو أن الصفحة التي تبحث عنها غير متوفرة أو قد تم نقلها.
          </p>
          <Link
            to="/"
            className="inline-block bg-blue-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-700 transition"
          >
            العودة إلى الصفحة الرئيسية
          </Link>
        </div>
      </div>
    </Layout>
  );
};

export default NotFound;
