import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "../state/hooks";
import { fetchMe } from "../state/authSlice";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const ROLE_LABELS: Record<string, { label: string; color: string; icon: string }> = {
  student:    { label: "Öğrenci",   color: "bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400",           icon: "🎓" },
  mentor:     { label: "Mentor",    color: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400", icon: "🎯" },
  alumni:     { label: "Mezun",     color: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",    icon: "🏆" },
  ambassador: { label: "Elçi",      color: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",        icon: "🌟" },
};

const STAT_ITEMS = [
  { label: "Gönderi", value: "3", icon: "📝" },
  { label: "Yorum",   value: "12", icon: "💬" },
  { label: "Beğeni",  value: "47", icon: "⬆️" },
];

export default function Profile() {
  useDocumentTitle("Profilim | Kampüs Otağı");
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user, status } = useAppSelector((s) => s.auth);

  useEffect(() => {
    if (!user) dispatch(fetchMe());
  }, []);

  useEffect(() => {
    if (status === "failed" && !user) navigate("/login");
  }, [status, user]);

  if (!user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-teal-500 border-t-transparent" />
      </div>
    );
  }

  const role = ROLE_LABELS[user.profile?.role] || ROLE_LABELS.student;

  return (
    <div className="min-h-screen dark:bg-[#0a0f1e]">
      {/* Cover */}
      <div className="h-40 bg-gradient-to-r from-teal-500 via-indigo-500 to-purple-600" />

      <div className="mx-auto max-w-4xl px-4 pb-12 sm:px-6">
        {/* Avatar + info */}
        <div className="-mt-16 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-end gap-4">
            <div className="relative">
              <img
                src={user.profile?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`}
                alt={user.username}
                className="h-28 w-28 rounded-2xl border-4 border-white bg-slate-100 object-cover shadow-xl dark:border-slate-900"
              />
              {user.profile?.is_verified && (
                <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-teal-500 text-white text-xs shadow-md">✓</span>
              )}
            </div>
            <div className="mb-1">
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-slate-900 dark:text-white">{user.full_name}</h1>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${role.color}`}>
                  {role.icon} {role.label}
                </span>
              </div>
              <p className="text-sm text-slate-500">@{user.username}</p>
            </div>
          </div>
          <Link
            to="/forum"
            className="rounded-xl bg-gradient-to-r from-teal-500 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:opacity-90 transition"
          >
            Foruma Git
          </Link>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {/* Left: info */}
          <div className="lg:col-span-2 space-y-5">
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {STAT_ITEMS.map((s) => (
                <div key={s.label} className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900">
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{s.value}</p>
                  <p className="text-xs text-slate-500">{s.icon} {s.label}</p>
                </div>
              ))}
            </div>

            {/* Bio */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
              <h2 className="mb-3 font-semibold text-slate-900 dark:text-white">Hakkımda</h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {user.profile?.bio || "Henüz bir biyografi eklenmemiş."}
              </p>
            </div>

            {/* Academic info */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
              <h2 className="mb-4 font-semibold text-slate-900 dark:text-white">Akademik Bilgiler</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  { label: "Üniversite", value: user.profile?.university, icon: "🏛️" },
                  { label: "Bölüm", value: user.profile?.department, icon: "📚" },
                  { label: "Sınıf", value: user.profile?.year ? `${user.profile.year}. Sınıf` : null, icon: "📅" },
                  { label: "E-posta", value: user.email, icon: "📧" },
                ].map(({ label, value, icon }) => (
                  <div key={label} className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
                    <span className="text-lg">{icon}</span>
                    <div>
                      <p className="text-xs text-slate-500">{label}</p>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">{value || "—"}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: badges */}
          <div className="space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
              <h2 className="mb-4 font-semibold text-slate-900 dark:text-white">Rozetler</h2>
              {user.profile?.badges?.length ? (
                <div className="flex flex-wrap gap-2">
                  {user.profile.badges.map((b: string) => (
                    <span key={b} className="rounded-full bg-gradient-to-r from-teal-500 to-indigo-600 px-3 py-1 text-xs font-semibold text-white shadow-sm">
                      ✨ {b}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-400">Henüz rozet kazanılmadı.</p>
              )}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
              <h2 className="mb-4 font-semibold text-slate-900 dark:text-white">Hesap Durumu</h2>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Doğrulanmış</span>
                  <span className={user.profile?.is_verified ? "text-emerald-600 dark:text-emerald-400" : "text-slate-400"}>
                    {user.profile?.is_verified ? "✓ Evet" : "✗ Hayır"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Rol</span>
                  <span className="font-medium text-slate-900 dark:text-white">{role.label}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Üyelik</span>
                  <span className="font-medium text-slate-900 dark:text-white">Aktif</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
