import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import hero from "@/assets/hero-chicken.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Chicken Republic" },
      { name: "description", content: "Proudly Nigerian since 2004. The story behind Africa's fastest-growing QSR brand." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <section className="relative overflow-hidden border-b border-border">
        <img src={hero} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 to-background" />
        <div className="relative mx-auto max-w-4xl px-6 py-24 text-center md:py-36">
          <p className="text-sm font-bold uppercase tracking-wider text-secondary">Our Story</p>
          <h1 className="mt-4 text-5xl font-black md:text-7xl">Proudly Nigerian.<br /><span className="text-primary">Soulfully Spiced.</span></h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">Since 2004, we've been on a mission to serve the boldest, most flavourful chicken across Africa — one Republic at a time.</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-16 px-6 py-24 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-black md:text-4xl">From one store to a movement.</h2>
          <p className="mt-6 text-muted-foreground">Founded by Food Concepts Plc in Lagos, Chicken Republic started with a simple promise — give Nigerians a chicken meal worth coming back for. Today, with over 200 stores across Nigeria and Ghana, we're the largest indigenous QSR brand in West Africa.</p>
          <p className="mt-4 text-muted-foreground">We grow our own birds, blend our own spices, and train every Citizen behind our counters to deliver the warm, "Nice Nice" service we're known for.</p>
        </div>
        <div className="grid grid-cols-2 gap-6">
          {[
            { n: "200+", l: "Stores" },
            { n: "20yrs", l: "Serving Nigeria" },
            { n: "5K+", l: "Citizens employed" },
            { n: "1M+", l: "Meals weekly" },
          ].map((s) => (
            <div key={s.l} className="rounded-3xl border border-border bg-card p-6">
              <div className="text-4xl font-black text-primary md:text-5xl">{s.n}</div>
              <div className="mt-2 text-sm text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-card/40">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <h2 className="text-center text-3xl font-black md:text-4xl">What we stand for</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              { t: "Nice Nice Service", d: "Warm, friendly and fast — every visit, every Citizen." },
              { t: "Quality You Can Taste", d: "Fresh ingredients, high standards, no shortcuts." },
              { t: "Naija Through & Through", d: "We celebrate Nigerian flavour, music and culture daily." },
            ].map((v) => (
              <div key={v.t} className="rounded-3xl border border-border bg-background p-8">
                <h3 className="text-xl font-bold text-secondary">{v.t}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}