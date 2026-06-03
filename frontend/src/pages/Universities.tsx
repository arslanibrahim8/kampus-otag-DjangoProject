import { useAppSelector } from "../state/hooks";
import { Container } from "../components/layout/Container";
import { Card } from "../components/data-display/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Link } from "react-router-dom";

export default function Universities() {
  const { highlights } = useAppSelector((s) => s.universities);

  return (
    <div className="py-10">
      <Container className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-accent">
            Kampüs Otağı
          </p>
          <h1 className="text-3xl font-bold text-brand">Üniversiteler</h1>
          <p className="max-w-2xl text-slate-600">
            Türkiye’deki üniversiteleri şehir, sıralama ve kampüs yaşamına göre keşfet.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((uni) => (
            <Card
              key={uni.id}
              title={uni.name}
              subtitle={`${uni.city} · ${uni.type === "public" ? "Devlet" : "Vakıf"}`}
              tags={uni.tags}
              meta={<Badge tone="info">{`TR #${uni.rank}`}</Badge>}
              media={<img src={uni.coverImage} alt={uni.name} className="h-full w-full object-cover" />}
            >
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                <span>İstihdam %{uni.employability}</span>
                <span>Yabancı %{uni.intlRate}</span>
              </div>
              <Link to={`/universities/${uni.id}`} className="mt-3 inline-flex">
                <Button size="sm" variant="secondary">
                  Detaya Git
                </Button>
              </Link>
            </Card>
          ))}
        </div>
      </Container>
    </div>
  );
}

