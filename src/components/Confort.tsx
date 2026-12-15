import { confort } from "@/data/confort";
import { fr } from "@/lib/fr";

// « Au salon » : ce que la cliente peut attendre de sa visite. Seules les lignes confirmées s'affichent.
export default function Confort() {
  const items = confort.filter((c) => c.ok);
  if (items.length === 0) return null;
  return (
    <div className="confort">
      <p className="lb dim confort__lead" data-fade>Au salon</p>
      <ul>
        {items.map((c) => (
          <li key={c.t} data-fade>
            <span className="bod confort__t">{fr(c.t)}</span>
            <span className="confort__d">{fr(c.d)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
