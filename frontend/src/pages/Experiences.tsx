import { useEffect, useState } from "react";
import { Container } from "../components/layout/Container";
import { Section } from "../components/layout/Section";
import { Card } from "../components/data-display/Card";
import { experienceService } from "../services/api";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function Experiences() {
  useDocumentTitle("Deneyimler | Kampüs Otağı");
  const [experiences, setExperiences] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    experienceService.getExperiences()
      .then((data) => {
        setExperiences(data.results || data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <Section
      spacing="lg"
      eyebrow="Kampüs Otağı"
      title="Öğrenci Deneyimleri ve Rehberler"
      description="Mezun, mentor ve elçilerin rozetli paylaşımlarıyla güvenilir ipuçları."
    >
      <Container className="grid gap-4 sm:grid-cols-2">
        {loading ? (
          <p className="text-slate-500">Yükleniyor...</p>
        ) : experiences.length > 0 ? (
          experiences.map((exp) => (
            <Card
              key={exp.id}
              title={exp.title}
              subtitle={exp.author}
              meta={<span className="rounded-full bg-teal-100 px-2.5 py-0.5 text-xs font-semibold text-teal-700">{exp.badge?.name || 'Öğrenci'}</span>}
            >
              {exp.content}
            </Card>
          ))
        ) : (
          <p className="text-slate-500">Henüz deneyim paylaşılmamış.</p>
        )}
      </Container>
    </Section>
  );
}
