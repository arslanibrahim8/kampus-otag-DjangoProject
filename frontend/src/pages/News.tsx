import { useDocumentTitle } from "../hooks/useDocumentTitle";

const NEWS_DATA = [
  {
    id: 1,
    category: "YÖK Kararı",
    title: "YÖK Hibrit Eğitim Modelini 2024-2025 Güz Dönemi İçin Onayladı",
    summary: "Yükseköğretim Kurulu, üniversitelerin ders başına %30'a kadar uzaktan eğitim uygulayabilmesine olanak tanıyan yeni kararnameyi yayımladı.",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
    date: "3 Haziran 2026",
    readTime: "4 dk",
    badge: "Manşet",
    badgeColor: "bg-red-500",
  },
  {
    id: 2,
    category: "Burs",
    title: "TÜBİTAK 2025 Lisansüstü Burs Başvuruları Açıldı",
    summary: "TÜBİTAK, yüksek lisans ve doktora öğrencilerine yönelik yurt içi burs programı başvurularını 15 Haziran'a kadar açık tutacak.",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80",
    date: "2 Haziran 2026",
    readTime: "3 dk",
    badge: "Burs",
    badgeColor: "bg-emerald-500",
  },
  {
    id: 3,
    category: "Yemekhane",
    title: "Devlet Üniversitelerinde Yemekhane Fiyatlarına Düzenleme",
    summary: "Öğrenci yemekhanelerinde ana yemek ücreti enflasyona göre güncellendi. Kredi ve yurt harçlarına da yeni düzenleme geliyor.",
    image: "https://images.unsplash.com/photo-1567521464027-f127ff144326?auto=format&fit=crop&w=800&q=80",
    date: "1 Haziran 2026",
    readTime: "2 dk",
    badge: "Kampüs",
    badgeColor: "bg-amber-500",
  },
  {
    id: 4,
    category: "Teknoloji",
    title: "İTÜ Yapay Zeka Araştırma Merkezi Açıldı",
    summary: "İstanbul Teknik Üniversitesi, Nvidia iş birliğiyle kurulan yapay zeka araştırma merkezini törenle açtı. Merkez 150 araştırmacıya ev sahipliği yapacak.",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?auto=format&fit=crop&w=800&q=80",
    date: "31 Mayıs 2026",
    readTime: "5 dk",
    badge: "Teknoloji",
    badgeColor: "bg-indigo-500",
  },
  {
    id: 5,
    category: "Kariyer",
    title: "Türkiye'de Yazılım Mühendisi Maaşları 2024 Raporuna Göre %47 Arttı",
    summary: "Kariyer.net ve LinkedIN Türkiye'nin ortak araştırması, yazılım sektöründeki maaşların geçen yıla kıyasla yüksek oranda arttığını ortaya koydu.",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=80",
    date: "30 Mayıs 2026",
    readTime: "6 dk",
    badge: "Kariyer",
    badgeColor: "bg-purple-500",
  },
  {
    id: 6,
    category: "Araştırma",
    title: "ODTÜ'nün Geliştirdiği Yerli Elektrikli Araç Bataryası Patent Aldı",
    summary: "ODTÜ Enerji Enstitüsü araştırmacılarının geliştirdiği yerli batarya teknolojisi, Avrupa Patent Ofisi'nden onay aldı.",
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=800&q=80",
    date: "29 Mayıs 2026",
    readTime: "4 dk",
    badge: "Araştırma",
    badgeColor: "bg-teal-500",
  },
];

const QUICK_LINKS = [
  { label: "Akademik Takvim", icon: "📅", desc: "2025-2026 dönem takvimi" },
  { label: "Öğrenci Belgesi", icon: "📋", desc: "e-Devlet üzerinden sorgula" },
  { label: "Kampüs Haritası", icon: "🗺️", desc: "İnteraktif üniversite haritası" },
  { label: "Burs Rehberi", icon: "💰", desc: "Tüm burs imkânları" },
];

export default function News() {
  useDocumentTitle("Haberler | Kampüs Otağı");
  const [headline, ...rest] = NEWS_DATA;

  return (
    <div className="min-h-screen dark:bg-[#0a0f1e]">
      {/* Header */}
      <div className="border-b border-slate-200 bg-gradient-to-r from-slate-800 to-slate-900 dark:border-slate-700">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <h1 className="text-2xl font-bold text-white">Haberler & Akademik Gündem</h1>
          <p className="mt-1 text-sm text-slate-400">YÖK kararları, burs duyuruları, kampüs haberleri</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Headline */}
            <div className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-900">
              <div className="relative h-64 overflow-hidden">
                <img src={headline.image} alt={headline.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold text-white ${headline.badgeColor}`}>{headline.badge}</span>
                  <h2 className="mt-2 text-xl font-bold text-white">{headline.title}</h2>
                  <p className="mt-1 text-sm text-slate-300">{headline.summary}</p>
                  <div className="mt-2 flex items-center gap-3 text-xs text-slate-400">
                    <span>📅 {headline.date}</span>
                    <span>⏱ {headline.readTime} okuma</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Rest */}
            <div className="grid gap-4 sm:grid-cols-2">
              {rest.map((news) => (
                <div key={news.id} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md dark:border-slate-700 dark:bg-slate-900">
                  <div className="relative h-36 overflow-hidden">
                    <img src={news.image} alt={news.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <span className={`absolute left-3 top-3 rounded-full px-2.5 py-0.5 text-xs font-bold text-white ${news.badgeColor}`}>{news.badge}</span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-slate-900 dark:text-white line-clamp-2 text-sm">{news.title}</h3>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{news.summary}</p>
                    <div className="mt-2 flex items-center gap-2 text-xs text-slate-400">
                      <span>{news.date}</span>
                      <span>·</span>
                      <span>{news.readTime} okuma</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Quick links */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
              <h3 className="mb-4 font-semibold text-slate-900 dark:text-white">⚡ Hızlı Erişim</h3>
              <div className="space-y-2">
                {QUICK_LINKS.map((link) => (
                  <button key={link.label} className="flex w-full items-center gap-3 rounded-xl p-3 text-left transition hover:bg-slate-50 dark:hover:bg-slate-800">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-lg dark:bg-slate-800">{link.icon}</span>
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">{link.label}</p>
                      <p className="text-xs text-slate-500">{link.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Trending topics */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
              <h3 className="mb-4 font-semibold text-slate-900 dark:text-white">🔥 Gündem</h3>
              <div className="space-y-3">
                {["#YÖKHibrit", "#TÜBİTAKBurs", "#AIHackathon", "#KampüsHayatı", "#YazılımKariyer"].map((tag, i) => (
                  <div key={tag} className="flex items-center gap-3">
                    <span className="text-xs font-bold text-slate-400">#{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex-1 text-sm font-medium text-teal-600 dark:text-teal-400">{tag}</span>
                    <span className="text-xs text-slate-400">{Math.floor(Math.random() * 500 + 50)} paylaşım</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
