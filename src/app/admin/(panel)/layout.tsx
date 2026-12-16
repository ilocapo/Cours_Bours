import AdminNav from "@/components/admin/AdminNav";
import { logout } from "../actions";
import { getStore } from "@/lib/booking/store";
import { requireUser } from "@/lib/admin/session";
import { NAV, can } from "@/lib/admin/roles";
import { ROLE_LABEL } from "@/lib/booking/types";

export default async function Panel({ children }: { children: React.ReactNode }) {
  const me = await requireUser();
  const store = await getStore();
  const items = NAV.filter((n) => (n.any ? n.any.some((p) => can(me.role, p)) : n.perm ? can(me.role, n.perm) : true));
  return (
    <div className="adm__shell">
      <AdminNav
        items={items.map((n) => ({ href: n.href, label: n.label }))}
        name={me.name}
        role={ROLE_LABEL[me.role]}
        base={store.kind === "supabase" ? "Base : Supabase" : "Base : fichier local (test)"}
        logout={logout}
      />
      <main className="adm__main" id="main">
        {store.kind === "memory" && process.env.NODE_ENV === "production" && (
          <p className="adm__warn" role="alert">
            Attention : le site n&apos;est pas relié à la base de données. Les réservations ne sont pas conservées. Vérifiez les variables SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY dans Vercel, puis faites un « Redeploy ».
          </p>
        )}
        {children}
      </main>
    </div>
  );
}
