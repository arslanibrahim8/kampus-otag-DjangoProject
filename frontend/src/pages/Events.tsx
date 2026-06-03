import { useEffect, useState } from "react";
import { eventService } from "../services/api";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import clsx from "clsx";

const CATEGORIES = [
  { value: "", label: "Tümü", icon: "🌐" },
  { value: "conference", label: "Konferans", icon: "🎤" },
  { value: "hackathon", label: "Hackathon", icon: "💻" },
  { value: "career", label: "Kariyer", icon: "💼" },
  { value: "workshop", label: "Atölye", icon: "🔧" },
  { value: "concert", label: "Konser", icon: "🎵" },
  { value: "sports", label: "Spor", icon: "⚽" },
];

const CAT_COLORS: Record<string, string> = {
  conference: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  hackathon: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  career: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  workshop: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
  concert: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400",
  sports: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  other: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400",
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
}

function formatDateShort(dateStr: string) {
  const d = new Date(dateStr);
  return { day: d.toLocaleDateString("tr-TR", { day: "numeric" }), month: d.toLocaleDateString("tr-TR", { month: "short" }) };
}

export default function Events() {
  useDocumentTitle("Etkinlikler | Kampüs Otağı");
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("");

  useEffect(() => {
    setLoading(true);
    const params: Record<string, string> = {};
    if (activeCategory) params.category = activeCategory;
    eventService.getEvents(params)
      .then((data) => setEvents(data.results || data))
      .finally(() => setLoading(false));
  }, [activeCategory]);

  const featured = events.filter((e) => e.is_featured).slice(0, 1)[0];
  const rest = events.filter((e) => !e.is_featured || e.id !== featured?.id);

  return (
    <div className="min-h-screen dark:bg-[#0a0f1e]">
      {/* Header */}
      <div className="border-b border-slate-200 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 dark:border-slate-700">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <h1 className="text-2xl font-bold text-white">Etkinlikler Planlayıcısı</h1>
          <p className="mt-1 text-sm text-indigo-100">Kampüs konsereleri, hackathonlar, zirveler ve kariyer günleri</p>
          {/* Category tabs */}
          <div className="mt-5 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={clsx(
                  "flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition",
                  activeCategory === cat.value
                    ? "bg-white text-indigo-700 shadow-sm"
                    : "bg-white/20 text-white hover:bg-white/30"
                )}
              >
                <span>{cat.icon}</span> {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => <div key={i} className="h-72 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />)}
          </div>
        ) : events.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900">
            <p className="text-3xl">📅</p>
            <p className="mt-2 text-slate-500">Bu kategoride etkinlik bulunamadı.</p>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Featured event */}
            {featured && (
              <div className="overflow-hidden rounded-3xl bg-white shadow-xl dark:bg-slate-900">
                <div className="grid lg:grid-cols-2">
                  <div className="relative min-h-[260px]">
                    <img
                      src={featured.cover_image}
                      alt={featured.title}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    <div className="absolute left-4 top-4">
                      <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-indigo-700 backdrop-blur">⭐ Öne Çıkan</span>
                    </div>
                  </div>
                  <div className="flex flex-col justify-center p-8">
                    <span className={clsx("mb-2 inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold", CAT_COLORS[featured.category])}>
                      {CATEGORIES.find((c) => c.value === featured.category)?.icon} {CATEGORIES.find((c) => c.value === featured.category)?.label}
                    </span>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{featured.title}</h2>
                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 line-clamp-3">{featured.description}</p>
                    <div className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                      <div className="flex items-center gap-2">
                        <svg className="h-4 w-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        {formatDate(featured.start_date)}
                      </div>
                      <div className="flex items-center gap-2">
                        <svg className="h-4 w-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                        {featured.venue}
                      </div>
                      <div className="flex items-center gap-2">
                        <svg className="h-4 w-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                        {featured.attendees_count} / {featured.capacity || "∞"} katılımcı
                      </div>
                    </div>
                    <div className="mt-5 flex items-center gap-3">
                      <button className="rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:opacity-90">
                        Katıl {featured.is_free ? "(Ücretsiz)" : ""}
                      </button>
                      <span className="text-sm text-slate-500 dark:text-slate-400">{featured.organizer}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Grid */}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((event) => {
                const dateInfo = formatDateShort(event.start_date);
                return (
                  <div key={event.id} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg dark:border-slate-700 dark:bg-slate-900">
                    <div className="relative h-44 overflow-hidden">
                      {event.cover_image ? (
                        <img src={event.cover_image} alt={event.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                      ) : (
                        <div className="flex h-full items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600 text-4xl">
                          {CATEGORIES.find((c) => c.value === event.category)?.icon || "🎉"}
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                      <div className="absolute left-3 top-3">
                        <span className={clsx("rounded-full px-2.5 py-1 text-xs font-semibold", CAT_COLORS[event.category])}>
                          {CATEGORIES.find((c) => c.value === event.category)?.label}
                        </span>
                      </div>
                      <div className="absolute right-3 top-3 flex flex-col items-center rounded-xl bg-white/90 px-2.5 py-1.5 text-center backdrop-blur shadow-sm">
                        <span className="text-lg font-black leading-none text-indigo-700">{dateInfo.day}</span>
                        <span className="text-xs font-semibold uppercase text-slate-500">{dateInfo.month}</span>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-slate-900 dark:text-white line-clamp-2">{event.title}</h3>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{event.description}</p>
                      <div className="mt-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                        <span>📍 {event.venue?.split(",")[0] || event.university}</span>
                        <span>👥 {event.attendees_count}</span>
                      </div>
                      <button className="mt-3 w-full rounded-xl border border-indigo-200 py-2 text-xs font-semibold text-indigo-600 transition hover:bg-indigo-50 dark:border-indigo-800 dark:text-indigo-400 dark:hover:bg-indigo-900/20">
                        {event.is_free ? "Ücretsiz Katıl" : "Kayıt Ol"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
