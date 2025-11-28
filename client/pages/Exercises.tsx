import Layout from "@/components/Layout";

export default function Exercises() {
  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">التمارين</h1>
        <p className="text-gray-600 mb-12">
          تمارين تطبيقية تساعدك على ترسيخ معارفك في مادة التربية الإسلامية
        </p>

        {/* Empty Exercises Section */}
        <div className="bg-white rounded-lg shadow-md p-8 border border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            التمارين المتاحة
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-50 rounded-lg p-8 border-2 border-dashed border-gray-300 text-center">
              <p className="text-gray-400 text-sm">تمارين قصيرة</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-8 border-2 border-dashed border-gray-300 text-center">
              <p className="text-gray-400 text-sm">أسئلة الفهم</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-8 border-2 border-dashed border-gray-300 text-center">
              <p className="text-gray-400 text-sm">موارد إضافية</p>
            </div>
          </div>

          <p className="text-gray-500 text-center mt-12 text-sm">
            سيتم إضافة التمارين والموارد التعليمية قريباً
          </p>
        </div>
      </div>
    </Layout>
  );
}
