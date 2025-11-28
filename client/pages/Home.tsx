import { Link } from "react-router-dom";
import Layout from "@/components/Layout";

export default function Home() {
  return (
    <Layout>
      {/* Main Hero Section */}
      <div className="bg-gradient-to-l from-blue-600 to-blue-500 text-white py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-8">منصة التربية الإسلامية</h1>
          <p className="text-lg opacity-90 leading-relaxed">
            منصة تعليمية متخصصة في مادة التربية الإسلامية للنظام التعليمي
            المغربي
          </p>
        </div>
      </div>

      {/* Description Section */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white rounded-lg shadow-md p-8 border border-gray-200 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            وصف مختصر للمادة
          </h2>
          <p className="text-gray-700 leading-relaxed text-lg">
            تسعى مادة التربية الإسلامية إلى غرس القيم الدينية، وتنمية الأخلاق،
            وتعزيز السلوك المسؤول لدى المتعلمين. تعتمد هذه المادة على القرآن
            الكريم، والسنة النبوية، والسيرة، والقيم الإسلامية التي توجه المتعلم
            نحو الفهم العميق والالتزام الواعي.
          </p>
        </div>

        {/* Objectives Section */}
        <div className="bg-white rounded-lg shadow-md p-8 border border-gray-200 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            أهداف الموقع
          </h2>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <span className="text-blue-600 font-bold text-lg flex-shrink-0">
                ✓
              </span>
              <span className="text-gray-700 text-lg">
                توفير دروس مبسطة وواضحة
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-600 font-bold text-lg flex-shrink-0">
                ✓
              </span>
              <span className="text-gray-700 text-lg">
                تقديم تمارين تطبيقية تساعد على ترسيخ التعلمات
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-600 font-bold text-lg flex-shrink-0">
                ✓
              </span>
              <span className="text-gray-700 text-lg">
                إتاحة نماذج للامتحانات
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-600 font-bold text-lg flex-shrink-0">
                ✓
              </span>
              <span className="text-gray-700 text-lg">
                تسهيل تواصل المتعلمين مع الأستاذ
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-600 font-bold text-lg flex-shrink-0">
                ✓
              </span>
              <span className="text-gray-700 text-lg">
                دعم التعلم الذاتي خارج الفصل الدراسي
              </span>
            </li>
          </ul>
        </div>

        {/* Quick Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <Link
            to="/courses"
            className="bg-blue-600 text-white text-center font-bold py-4 px-6 rounded-lg hover:bg-blue-700 transition shadow-md"
          >
            الانتقال إلى الدروس
          </Link>
          <Link
            to="/exercises"
            className="bg-blue-600 text-white text-center font-bold py-4 px-6 rounded-lg hover:bg-blue-700 transition shadow-md"
          >
            الانتقال إلى التمارين
          </Link>
          <Link
            to="/exams"
            className="bg-blue-600 text-white text-center font-bold py-4 px-6 rounded-lg hover:bg-blue-700 transition shadow-md"
          >
            الامتحانات
          </Link>
          <Link
            to="/contact"
            className="bg-blue-600 text-white text-center font-bold py-4 px-6 rounded-lg hover:bg-blue-700 transition shadow-md"
          >
            اتصل بنا
          </Link>
        </div>
      </div>
    </Layout>
  );
}
