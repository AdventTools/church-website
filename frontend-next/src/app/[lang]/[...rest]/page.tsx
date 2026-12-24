import { notFound } from 'next/navigation';

// Prinde orice adresă fără pagină, ca vizitatorul să primească `[lang]/not-found.tsx` în limba lui.
// Fără ruta asta, Next servește pagina lui implicită, în engleză și fără meniu.
// Dinamică: altfel fiecare adresă greșită, inclusiv cele încercate de roboți, ar rămâne pe disc, în cache.
export const dynamic = 'force-dynamic';

export default function UnknownPage() {
  notFound();
}
