import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Phone, Clock, Search } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/locations")({
  head: () => ({
    meta: [
      { title: "Locations — Chicken Republic" },
      { name: "description", content: "Find a Chicken Republic store near you. 200+ locations across Nigeria and Ghana." },
    ],
  }),
  component: LocationsPage,
});

const stores = [
  { city: "Lagos", name: "Lekki Phase 1", address: "Admiralty Way, Lekki Phase 1", hours: "8am – 11pm", phone: "0700-CHICKEN" },
  { city: "Lagos", name: "Ikeja City Mall", address: "Alausa, Obafemi Awolowo Way", hours: "9am – 10pm", phone: "0700-CHICKEN" },
  { city: "Lagos", name: "Victoria Island", address: "Adeola Odeku Street, V.I", hours: "8am – 12am", phone: "0700-CHICKEN" },
  { city: "Abuja", name: "Wuse 2", address: "Aminu Kano Crescent, Wuse 2", hours: "8am – 11pm", phone: "0700-CHICKEN" },
  { city: "Abuja", name: "Jabi Lake Mall", address: "Jabi District, Abuja", hours: "10am – 10pm", phone: "0700-CHICKEN" },
  { city: "Port Harcourt", name: "GRA Phase 2", address: "Aba Road, GRA Phase 2", hours: "8am – 11pm", phone: "0700-CHICKEN" },
  { city: "Ibadan", name: "Ring Road", address: "Ring Road, Ibadan", hours: "8am – 10pm", phone: "0700-CHICKEN" },
  { city: "Accra", name: "East Legon", address: "Lagos Avenue, East Legon", hours: "9am – 11pm", phone: "+233-302-CHICKEN" },
];

function LocationsPage() {
  const [q, setQ] = useState("");
  const filtered = stores.filter((s) => (s.city + s.name + s.address).toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <section className="border-b border-border bg-card/40">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <p className="text-sm font-bold uppercase tracking-wider text-secondary">Store Locator</p>
          <h1 className="mt-3 text-5xl font-black md:text-6xl">Find your Republic.</h1>
          <p className="mt-4 max-w-xl text-muted-foreground">200+ stores across Nigeria & Ghana. Search by city, neighbourhood or landmark.</p>

          <div className="mt-8 flex max-w-xl items-center gap-3 rounded-full border border-border bg-background px-5 py-3">
            <Search size={18} className="text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Try 'Lekki' or 'Wuse'…"
              className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s) => (
            <article key={s.name} className="rounded-3xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:border-primary/60">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-secondary">{s.city}</span>
                  <h3 className="mt-1 text-xl font-bold">{s.name}</h3>
                </div>
                <div className="grid h-10 w-10 place-items-center rounded-full bg-primary/15 text-primary"><MapPin size={18} /></div>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">{s.address}</p>
              <div className="mt-4 space-y-2 border-t border-border pt-4 text-sm text-muted-foreground">
                <p className="flex items-center gap-2"><Clock size={14} /> {s.hours}</p>
                <p className="flex items-center gap-2"><Phone size={14} /> {s.phone}</p>
              </div>
              <button className="mt-5 w-full rounded-full bg-primary py-2.5 text-sm font-bold text-primary-foreground hover:scale-[1.02]">Get Directions</button>
            </article>
          ))}
          {filtered.length === 0 && (
            <p className="col-span-full py-16 text-center text-muted-foreground">No stores match your search.</p>
          )}
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}