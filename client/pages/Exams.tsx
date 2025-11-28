import Layout from "@/components/Layout";

export default function Exams() {
  const sections = [
    {
      title: "امتحانات محلية",
      description: "اختبارات في المدرسة والمستوى المحلي",
    },
    {
      title: "امتحانات موحدة",
      description: "الامتحانات الموحدة على مستوى الأكاديمية",
    },
    {
      title: "امتحانات جهوية",
      description: "الامتحانات الجهوية والموحدة الوطنية",
    },
  ];

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">الامتحانات</h1>
        <p className="text-gray-600 mb-12">
          نماذج من الامتحانات السابقة والموارد التحضيرية
        </p>

        {/* Exam Sections */}
        <div className="space-y-8">
          {sections.map((section, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md p-8 border border-gray-200"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {section.title}
              </h2>
              <p className="text-gray-600 mb-8">{section.description}</p>

              {/* Empty Exam Files Placeholder */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-lg p-8 border-2 border-dashed border-gray-300 text-center">
                  <p className="text-gray-400 text-sm">📄 موضوع الامتحان</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-8 border-2 border-dashed border-gray-300 text-center">
                  <p className="text-gray-400 text-sm">✓ التصحيح</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
