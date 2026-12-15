import Chrome from "./Chrome";
import Title from "./Title";
import { formules } from "@/data/formules";
import { fr } from "@/lib/fr";

// Formules à plusieurs prestations. Rien ne s'affiche tant qu'une formule n'est pas confirmée (`ok: true`).
export default function Formules() {
  const items = formules.filter((f) => f.ok);
  if (items.length === 0) return null;
  return (
    <section className="sec sec--prune" id="formules">
      <div className="wrap">
        <Chrome left="Formules" right="Plusieurs soins, une visite" />
        <Title lines={["Plusieurs soins,", "une seule visite."]} />
        <ul className="confort__list">
          {items.map((f) => (
            <li key={f.t} data-fade><span className="bod confort__t">{fr(f.t)}</span><span className="confort__d">{fr(f.d)}</span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
