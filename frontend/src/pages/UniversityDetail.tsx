import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Container } from "../components/layout/Container";
import { Button } from "../components/ui/Button";
import { universityService } from "../services/api";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function UniversityDetail() {
  const { id } = useParams<{ id: string }>();
  const [uni, setUni] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useDocumentTitle(uni ? `${uni.name} | Kampüs Otağı` : "Üniversite | Kampüs Otağı");

  useEffect(() => {
    if (id) {
      universityService.getUniversity(id)
        .then((data) => { setUni(data); setLoading(false); })
        .catch(() => setLoading(false));
    }
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-teal-500 border-t-transparent" />
      </div>
    );
  }

  if (!uni) {
    return (
      <div className="py-10">
        <Container className="space-y-4">
          <p className="text-slate-500">Üniversite bulunamadı.</p>
          <Link to="/universities"><Button variant="secondary">Listeye Dön</Button></Link>
        </Container>
      </div>
    );
  }

  return (
    <div className="pb-16 dark:bg-[#0a0f1e]">
      <div className="relative isolate overflow-hidden bg-gradient-to-br from-teal-500/10 via-white to-indigo-500/5 dark:from-teal-900/20 dark:via-slate-900 dark:to-indigo-900/10">
        <Container className="flex flex-col gap-6 py-12 sm:py-16">
          <div className="flex flex-col gap-3">
            <span className="inline-flex w-fit rounded-full bg-teal-100 px-3 py-0.5 text-sm font-bold text-teal-700 dark:bg-teal-900/30 dark:text-teal-400">
              TR #{uni.ranking_tr ?? '—'}
            </span>
            <h1 className="text-3xl font-bold text-brand dark:text-white sm:text-4xl">{uni.name}</h1>
            <p className="text-slate-600 dark:text-slate-400">
              {uni.city} · {uni.type === "public" ? "Devlet" : "Vakıf"} üniversitesi
            </p>
            <div className="flex flex-wrap gap-2">
              {(uni.tags || []).map((tag: any) => (
                <span key={typeof tag === "string" ? tag : tag.id} className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700 shadow-sm dark:bg-slate-800 dark:text-slate-300">
                  {typeof tag === "string" ? tag : tag.name}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-slate-600 dark:text-slate-400">
              {uni.stats_employability && <span>İstihdam: %{uni.stats_employability}</span>}
              {uni.stats_intl_rate && <span>Yabancı öğrenci: %{uni.stats_intl_rate}</span>}
              {uni.stats_students && <span>Öğrenci: {uni.stats_students.toLocaleString('tr-TR')}</span>}
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 overflow-hidden rounded-2xl border border-slate-100 shadow-sm dark:border-slate-700">
              <img
                src={uni.cover_image || "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80"}
                alt={uni.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="space-y-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
              <h2 className="text-lg font-semibold text-brand dark:text-white">Hızlı Bilgiler</h2>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li>✓ Geniş kampüs yaşamı ve aktif öğrenci toplulukları.</li>
                <li>✓ Ar-Ge ve uluslararası değişim anlaşmaları.</li>
                <li>✓ Mezun ve mentor rozetleriyle güvenilir deneyimler.</li>
              </ul>
              {uni.departments?.length > 0 && (
                <div>
                  <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">Bölümler</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {uni.departments.map((d: string) => (
                      <span key={d} className="rounded-lg bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">{d}</span>
                    ))}
                  </div>
                </div>
              )}
              <Link to="/experiences">
                <Button variant="secondary" className="w-full">Öğrenci Deneyimlerini Gör</Button>
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}
