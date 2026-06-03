import { useState, FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../state/hooks";
import { registerUser, clearError } from "../state/authSlice";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const UNIVERSITIES = ["İTÜ", "ODTÜ", "Boğaziçi Üniversitesi", "Hacettepe Üniversitesi", "Koç Üniversitesi", "Sabancı Üniversitesi", "Bilkent Üniversitesi", "Ankara Üniversitesi", "İstanbul Üniversitesi", "Diğer"];
const ROLES = [
  { value: "student", label: "Öğrenci", icon: "🎓" },
  { value: "mentor", label: "Mentor", icon: "🎯" },
  { value: "alumni", label: "Mezun", icon: "🏆" },
  { value: "ambassador", label: "Elçi", icon: "🌟" },
];

export default function Register() {
  useDocumentTitle("Kayıt Ol | Kampüs Otağı");
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { status, error } = useAppSelector((s) => s.auth);
  const [form, setForm] = useState({
    username: "", email: "", first_name: "", last_name: "",
    password: "", password2: "", role: "student", university: "", department: "",
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    dispatch(clearError());
    const res = await dispatch(registerUser(form));
    if (registerUser.fulfilled.match(res)) {
      navigate("/forum");
    }
  };

  const field = (name: keyof typeof form, label: string, type = "text", placeholder = "") => (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">{label}</label>
      <input
        type={type}
        required={["username", "email", "password", "password2"].includes(name)}
        value={form[name]}
        onChange={(e) => setForm({ ...form, [name]: e.target.value })}
        placeholder={placeholder}
        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500"
      />
    </div>
  );

  return (
    <div className="flex min-h-[calc(100vh-64px)] items-center justify-center px-4 py-12">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-teal-400/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-indigo-400/10 blur-3xl" />
      </div>

      <div className="w-full max-w-lg animate-slide-up">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xl dark:border-slate-700 dark:bg-slate-900">
          <div className="mb-6 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-indigo-600 text-white font-black shadow-lg">
              KO
            </div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Topluluğa Katıl</h1>
            <p className="mt-1 text-sm text-slate-500">Kampüs Otağı'nda hesap oluştur</p>
          </div>

          {error && (
            <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-900/20 dark:text-red-400">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Role picker */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">Rolün</label>
              <div className="grid grid-cols-4 gap-2">
                {ROLES.map((r) => (
                  <button
                    key={r.value}
                    type="button"
                    onClick={() => setForm({ ...form, role: r.value })}
                    className={`flex flex-col items-center gap-1 rounded-xl border py-2.5 text-xs font-medium transition ${
                      form.role === r.value
                        ? "border-teal-500 bg-teal-50 text-teal-700 dark:bg-teal-900/20 dark:text-teal-400"
                        : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400"
                    }`}
                  >
                    <span className="text-base">{r.icon}</span>
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {field("first_name", "Ad", "text", "Adın")}
              {field("last_name", "Soyad", "text", "Soyadın")}
            </div>

            {field("username", "Kullanıcı Adı *", "text", "kullanici_adi")}
            {field("email", "E-posta *", "email", "ornek@email.com")}

            {/* University select */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Üniversite</label>
              <select
                value={form.university}
                onChange={(e) => setForm({ ...form, university: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <option value="">Üniversite seç...</option>
                {UNIVERSITIES.map((u) => <option key={u} value={u}>{u}</option>)}
              </select>
            </div>

            {field("department", "Bölüm", "text", "Ör: Bilgisayar Mühendisliği")}

            <div className="grid grid-cols-2 gap-3">
              {field("password", "Şifre *", "password", "••••••••")}
              {field("password2", "Şifre Tekrar *", "password", "••••••••")}
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="mt-2 w-full rounded-xl bg-gradient-to-r from-teal-500 to-indigo-600 py-3 text-sm font-semibold text-white shadow-md transition hover:opacity-90 disabled:opacity-60"
            >
              {status === "loading" ? "Hesap oluşturuluyor..." : "Kayıt Ol"}
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-slate-500">
            Zaten hesabın var mı?{" "}
            <Link to="/login" className="font-semibold text-teal-600 hover:underline dark:text-teal-400">
              Giriş yap
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
