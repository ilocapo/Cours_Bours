import { faq } from "@/data/faq";
import { fr } from "@/lib/fr";

export default function Faq({ animate = true, limit }: { animate?: boolean; limit?: number }) {
  const items = faq.filter((f) => f.ok !== false).slice(0, limit);
  return (
    <div className="faq">
      {items.map((f) => (
        <details key={f.q} className="faq__item" {...(animate ? { "data-fade": true } : {})}>
          <summary className="bod faq__q">{fr(f.q)}</summary>
          <p className="faq__a">{fr(f.a)}</p>
        </details>
      ))}
    </div>
  );
}
