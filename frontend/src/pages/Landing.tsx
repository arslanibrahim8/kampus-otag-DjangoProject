import { Link } from "react-router-dom";
import { Container } from "../components/layout/Container";
import { useAppSelector } from "../state/hooks";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const FEATURES = [
  { icon: "📚", title: "Akademik Paylaşım", desc: "Ders notları, sınav arşivleri ve bölüm bazlı tartışmalar" },
  { icon: "🎯", title: "Mentorluk", desc: "Kıdemli öğrencilerden birebir kariyer ve akademik tavsiyeler" },
  { icon: "🚀", title: "Projeler", desc: "Startup ve yazılım projeleri için takım arkadaşı bul" },
  { icon: "🎭", title: "Kulüpler", desc: "Öğrenci kulübü duyuruları ve sosyal etkinlikler" },
];

const STATS = [
  { value: "120+", label: "Üniversite" },
  { value: "12", label: "Aktif Üye" },
  { value: "10", label: "Forum Gönderisi" },
  { value: "5", label: "Etkinlik" },
];

export default function Landing() {
  useDocumentTitle("Kampüs Otağı | Türkiye'nin Öğrenci Platformu");
  const { highlights } = useAppSelector((s) => s.universities);

  return (
    <div className="dark:bg-[#0a0f1e]">
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        {/* Background gradient blobs */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 -right-20 h-[500px] w-[500px] rounded-full bg-teal-400/20 blur-3xl dark:bg-teal-500/10" />
          <div className="absolute top-20 -left-20 h-[400px] w-[400px] rounded-full bg-indigo-400/20 blur-3xl dark:bg-indigo-500/10" />
        </div>

        <Container className="relative py-20 text-center lg:py-28">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-4 py-1.5 text-xs font-semibold text-teal-700 dark:border-teal-800 dark:bg-teal-900/30 dark:text-teal-400">
            🎓 Türkiye'nin Öğrenci Topluluğu · Yeni Nesil Platform
          </div>

          <h1 className="mt-5 text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-6xl">
            Kampüs hayatını{" "}
            <span className="gradient-text">birlikte</span>{" "}
            keşfet
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600 dark:text-slate-400">
            Ders notları, sınav arşivleri, mentorluk, projeler ve etkinlikler. Kampüs Otağı, tercihten mezuniyete kadar tek dijital toplanma alanın.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link to="/register" className="rounded-xl bg-gradient-to-r from-teal-500 to-indigo-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg transition hover:opacity-90">
              Ücretsiz Katıl
            </Link>
            <Link to="/forum" className="rounded-xl border border-slate-200 bg-white px-7 py-3.5 text-base font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700">
              Forumu Keşfet →
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-8">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-3xl font-extrabold text-teal-600 dark:text-teal-400">{s.value}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{s.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Features */}
      <section className="border-y border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-900">
        <Container>
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Tek platformda her şey</h2>
            <p className="mt-2 text-slate-500">Akademik başarıdan kariyer yolculuğuna her adımda yanında</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f) => (
              <div key={f.title} className="group rounded-2xl border border-slate-100 bg-slate-50 p-6 transition hover:border-teal-300 hover:bg-teal-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-teal-700 dark:hover:bg-teal-900/20">
                <span className="text-3xl">{f.icon}</span>
                <h3 className="mt-3 font-semibold text-slate-900 dark:text-white">{f.title}</h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{f.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Universities */}
      {highlights.length > 0 && (
        <section className="py-16 dark:bg-[#0a0f1e]">
          <Container>
            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-teal-600 dark:text-teal-400">Öne Çıkanlar</p>
                <h2 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">Türkiye'nin güçlü kampüsleri</h2>
              </div>
              <Link to="/universities" className="text-sm font-semibold text-teal-600 hover:underline dark:text-teal-400">Tümünü gör →</Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {highlights.slice(0, 6).map((uni) => (
                <Link key={uni.id} to={`/universities/${uni.id}`} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg dark:border-slate-700 dark:bg-slate-900">
                  <div className="relative h-36 overflow-hidden">
                    <img src={uni.coverImage} alt={uni.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-bold text-indigo-700 backdrop-blur">TR #{uni.rank}</span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-slate-900 dark:text-white">{uni.name}</h3>
                    <p className="mt-0.5 text-xs text-slate-500">{uni.city} · {uni.type === "public" ? "Devlet" : "Vakıf"}</p>
                    <div className="mt-2 flex gap-1 flex-wrap">
                      {uni.tags.slice(0, 2).map((t: string) => (
                        <span key={t} className="rounded-full bg-teal-50 px-2 py-0.5 text-xs font-medium text-teal-700 dark:bg-teal-900/20 dark:text-teal-400">{t}</span>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* CTA */}
      <section className="border-t border-slate-200 bg-gradient-to-r from-teal-600 to-indigo-700 py-16 dark:border-slate-800">
        <Container className="text-center">
          <h2 className="text-3xl font-extrabold text-white">Topluluğa katılmaya hazır mısın?</h2>
          <p className="mt-3 text-lg text-teal-100">Binlerce öğrenci Kampüs Otağı'nda bilgi paylaşıyor, birbirine mentorluk yapıyor ve proje üretiyor.</p>
          <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link to="/register" className="rounded-xl bg-white px-7 py-3.5 text-base font-bold text-teal-700 shadow-lg transition hover:bg-teal-50">
              Hemen Başla
            </Link>
            <Link to="/forum" className="rounded-xl border border-white/30 px-7 py-3.5 text-base font-semibold text-white transition hover:bg-white/10">
              Foruma Göz At
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
