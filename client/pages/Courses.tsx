import Layout from "@/components/Layout";

export default function Courses() {
  const sections = [
    {
      title: "تزكية قرآن كريم",
      description: "دروس في تزكية النفس من خلال القرآن الكريم",
    },
    {
      title: "تزكية عقيدة",
      description: "تقوية العقيدة الإسلامية والإيمان الراسخ",
    },
    {
      title: "الاستجابة",
      description: "دروس في استجابة الأوامر الشرعية والتعليمات الإسلامية",
    },
    {
      title: "الاقتداء",
      description: "الاقتداء بسيدنا محمد صلى الله عليه وسلم والصحابة الكرام",
    },
    {
      title: "القسط",
      description: "العدل والإنصاف في المعاملات والأحكام الإسلامية",
    },
    {
      title: "الحكمة",
      description: "الحكمة في التعامل والسلوك والقرارات الحياتية",
    },
  ];

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">الدروس</h1>
        <p className="text-gray-600 mb-12">
          جميع دروس مادة التربية الإسلامية منظمة حسب المجالات
        </p>

        {/* Sections */}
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

              {/* Empty Cards Placeholder */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-lg p-8 border-2 border-dashed border-gray-300 text-center">
                  <p className="text-gray-400 text-sm">
                    سيتم إضافة محتوى قريباً
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-8 border-2 border-dashed border-gray-300 text-center">
                  <p className="text-gray-400 text-sm">
                    سيتم إضافة محتوى قريباً
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
