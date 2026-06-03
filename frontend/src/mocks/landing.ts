import type { Advantage, HowItWorksStep } from "../types/content";
import type { UniversityHighlight } from "../types/university";

export const featuredUniversities: UniversityHighlight[] = [
  {
    id: "itu",
    name: "İstanbul Teknik Üniversitesi",
    city: "İstanbul",
    type: "public",
    rank: 1,
    employability: 92,
    intlRate: 18,
    badge: "ambassador",
    coverImage:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80",
    tags: ["Mühendislik", "Ar-Ge", "Teknoloji"],
  },
  {
    id: "odtu",
    name: "Orta Doğu Teknik Üniversitesi",
    city: "Ankara",
    type: "public",
    rank: 2,
    employability: 90,
    intlRate: 16,
    badge: "mentor",
    coverImage:
      "https://images.unsplash.com/photo-1501707305551-9b2adda5e527?auto=format&fit=crop&w=1200&q=80",
    tags: ["Bilim", "Kampüs Yaşamı", "Topluluklar"],
  },
  {
    id: "bilkent",
    name: "Bilkent Üniversitesi",
    city: "Ankara",
    type: "private",
    rank: 3,
    employability: 88,
    intlRate: 22,
    badge: "alumni",
    coverImage:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    tags: ["Sanat", "Burs", "Uluslararası"],
  },
  {
    id: "bogazici",
    name: "Boğaziçi Üniversitesi",
    city: "İstanbul",
    type: "public",
    rank: 4,
    employability: 91,
    intlRate: 20,
    coverImage:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80",
    tags: ["Araştırma", "Deneyim", "Sosyal"],
  },
];

export const steps: HowItWorksStep[] = [
  {
    id: "discover",
    title: "Keşfet",
    description: "Şehir, bölüm ve yaşam tercihlerine göre üniversiteleri incele.",
    icon: "compass",
  },
  {
    id: "compare",
    title: "Karşılaştır",
    description: "Sıralama, istihdam ve kampüs hayatı verilerini yan yana gör.",
    icon: "scales",
  },
  {
    id: "connect",
    title: "Bağlan",
    description: "Mezun rozetleri ve öğrenci deneyimleriyle güvenilir bilgiler al.",
    icon: "sparkles",
  },
];

export const advantages: Advantage[] = [
  {
    id: "verified",
    title: "Doğrulanmış Bilgiler",
    description: "Kaynağı belli, güncel akademik ve kampüs verileri.",
    icon: "shield-check",
  },
  {
    id: "experiences",
    title: "Öğrenci Deneyimleri",
    description: "Gerçek öğrencilerden rehberler, ipuçları ve puanlamalar.",
    icon: "chat",
  },
  {
    id: "clubs",
    title: "Kulüp ve Etkinlikler",
    description: "Aktif topluluklar, etkinlik takvimi ve katılım fırsatları.",
    icon: "users",
  },
  {
    id: "badges",
    title: "Rozet ve Güven",
    description: "Mentor, mezun ve elçi rozetleriyle güvenilir profiller.",
    icon: "badge-check",
  },
];

