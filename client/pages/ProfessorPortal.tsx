import { useState } from "react";
import Layout from "@/components/Layout";

export default function ProfessorPortal() {
  const [mode, setMode] = useState<"login" | "register" | "dashboard">("login");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [professorName, setProfessorName] = useState("");

  const [loginData, setLoginData] = useState({
    username: "",
    password: "",
  });

  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleLoginChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setLoginData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRegisterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setRegisterData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginData.username && loginData.password) {
      setIsLoggedIn(true);
      setProfessorName(loginData.username);
      setMode("dashboard");
      setLoginData({ username: "", password: "" });
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      registerData.name &&
      registerData.email &&
      registerData.password &&
      registerData.password === registerData.confirmPassword
    ) {
      setIsLoggedIn(true);
      setProfessorName(registerData.name);
      setMode("dashboard");
      setRegisterData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setMode("login");
    setProfessorName("");
  };

  if (isLoggedIn && mode === "dashboard") {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto px-6 py-12">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h1 className="text-4xl font-bold text-gray-900">
                مرحباً، {professorName}
              </h1>
              <p className="text-gray-600 mt-2">أنت الآن في فضاء الأستاذ</p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-red-700 transition"
            >
              تسجيل الخروج
            </button>
          </div>

          {/* Upload Section */}
          <div className="bg-white rounded-lg shadow-md p-12 border border-gray-200 text-center">
            <div className="border-4 border-dashed border-gray-300 rounded-lg p-12">
              <p className="text-gray-600 text-lg font-semibold mb-4">
                Upload your document
              </p>
              <p className="text-gray-500 mb-6">تحميل الوثيقة</p>
              <input
                type="file"
                className="block mx-auto mb-4"
                accept=".pdf,.jpg,.png,.doc,.docx"
              />
              <button className="bg-blue-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-700 transition">
                رفع الملف
              </button>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-md mx-auto px-6 py-12">
        {/* Tab Switch */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setMode("login")}
            className={`flex-1 font-bold py-3 px-4 rounded-lg transition ${
              mode === "login"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            تسجيل الدخول
          </button>
          <button
            onClick={() => setMode("register")}
            className={`flex-1 font-bold py-3 px-4 rounded-lg transition ${
              mode === "register"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            إنشاء حساب
          </button>
        </div>

        {/* Login Form */}
        {mode === "login" && (
          <div className="bg-white rounded-lg shadow-md p-8 border border-gray-200">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">
              تسجي�� الدخول
            </h1>
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  اسم المستخدم
                </label>
                <input
                  type="text"
                  name="username"
                  value={loginData.username}
                  onChange={handleLoginChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="أدخل اسم المستخدم"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  كلمة المرور
                </label>
                <input
                  type="password"
                  name="password"
                  value={loginData.password}
                  onChange={handleLoginChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="••••••••"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition"
              >
                تسجيل الدخول
              </button>
            </form>
          </div>
        )}

        {/* Register Form */}
        {mode === "register" && (
          <div className="bg-white rounded-lg shadow-md p-8 border border-gray-200">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">
              إنشاء حساب جديد
            </h1>
            <form onSubmit={handleRegister} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  الاسم الكامل
                </label>
                <input
                  type="text"
                  name="name"
                  value={registerData.name}
                  onChange={handleRegisterChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="أدخل اسمك الكامل"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  البريد الإلكتروني
                </label>
                <input
                  type="email"
                  name="email"
                  value={registerData.email}
                  onChange={handleRegisterChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="example@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  كلمة المرور
                </label>
                <input
                  type="password"
                  name="password"
                  value={registerData.password}
                  onChange={handleRegisterChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="••••••••"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  تأكيد كلمة ��لمرور
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={registerData.confirmPassword}
                  onChange={handleRegisterChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="••••••••"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition"
              >
                إنشاء حساب
              </button>
            </form>
          </div>
        )}
      </div>
    </Layout>
  );
}
