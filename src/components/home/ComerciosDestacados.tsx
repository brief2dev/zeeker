import SectionHeader from "../ui/SectionHeader";
import ComercioCard from "./ComercioCard";
import type { Comercio } from "../../data/mock-data";

type ComerciosDestacadosProps = {
  comercios: Comercio[];
};

export default function ComerciosDestacados({ comercios }: ComerciosDestacadosProps) {
  if (comercios.length === 0) return null;

  return (
    <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
      <SectionHeader
        id="destacados"
        title="Comercios destacados"
        description="Los lugares que la gente de Ticul más recomienda."
      />

      <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {comercios.map((comercio) => (
          <ComercioCard key={comercio.slug} comercio={comercio} />
        ))}
      </div>
    </section>
  );
}
