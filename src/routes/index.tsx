import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Flame, Zap, Heart, MapPin } from "lucide-react";
import hero from "@/assets/hero-chicken.jpg";
import burger from "@/assets/menu-burger.jpg";
import pot from "@/assets/menu-pot.jpg";
import wrap from "@/assets/menu-wrap.jpg";
import bucket from "@/assets/menu-bucket.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Chicken Republic — Soulfully Spiced. Seriously Loved." },
      { name: "description", content: "Africa's fastest-growing QSR. Order soulfully spiced chicken, pot meals, and signature ChickWhizz across Nigeria." },
      { property: "og:title", content: "Chicken Republic" },
      { property: "og:description", content: "Soulfully spiced. Seriously loved." },
    ],
  }),
  component: Index,
});

const signatures = [
  { name: "Refuel Max", desc: "Half rotisserie chicken, jollof & plantain", price: "₦4,500", img: pot },
  { name: "Chief Burger", desc: "Crispy spiced fillet, special sauce", price: "₦2,800", img: burger },
  { name: "ChickWhizz", desc: "Hand-rolled wrap, Nigerian flavour", price: "₦1,950", img: wrap },
  { name: "Family Bucket", desc: "10 pieces of soulfully spiced chicken", price: "₦9,800", img: bucket },
];

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={hero} alt="Spiced chicken" className="h-full w-full object-cover opacity-40" width={1600} height={1024} />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        </div>
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-24 md:grid-cols-2 md:py-36">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-secondary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-secondary">
              <Flame size={14} /> Africa's Soulful Chicken
            </span>
            <h1 className="mt-6 text-5xl font-black leading-[1.05] md:text-7xl">
              Soulfully Spiced.<br />
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Seriously Loved.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">
              From Lagos to Lokoja — over 200 stores serving the chicken Nigeria can't stop talking about.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#" className="rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-primary-foreground shadow-[var(--shadow-glow)] transition hover:scale-105">Order Now</a>
              <Link to="/menu" className="rounded-full border border-border px-7 py-3.5 text-sm font-bold transition hover:border-secondary hover:text-secondary">View Menu</Link>
            </div>
          </div>
        </div>
      </section>

      {/* SIGNATURE MEALS */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-secondary">Citizen Favourites</p>
            <h2 className="mt-2 text-4xl font-black md:text-5xl">Signature Meals</h2>
          </div>
          <Link to="/menu" className="hidden text-sm font-semibold text-primary hover:underline md:inline">See full menu →</Link>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {signatures.map((m) => (
            <article key={m.name} className="group overflow-hidden rounded-3xl border border-border bg-card transition hover:-translate-y-1 hover:border-primary/60">
              <div className="aspect-square overflow-hidden">
                <img src={m.img} alt={m.name} loading="lazy" width={800} height={800} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold">{m.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{m.desc}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-lg font-black text-secondary">{m.price}</span>
                  <button className="rounded-full bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary hover:bg-primary hover:text-primary-foreground">Add</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* WHY */}
      <section className="border-y border-border bg-card/40">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-3">
          {[
            { icon: Flame, title: "Soulfully Spiced", text: "Our secret blend of African spices in every bite." },
            { icon: Zap, title: "Fast & Fresh", text: "Hot meals served quick — no compromise on quality." },
            { icon: Heart, title: "Proudly Nigerian", text: "Built in Naija. Loved across the continent since 2004." },
          ].map((f) => (
            <div key={f.title} className="flex gap-4">
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-primary/15 text-primary"><f.icon /></div>
              <div>
                <h3 className="text-xl font-bold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DEAL CTA */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="relative overflow-hidden rounded-3xl bg-[var(--gradient-hero)] p-10 md:p-16">
          <div className="relative max-w-xl">
            <p className="text-sm font-bold uppercase tracking-wider text-primary-foreground/80">Everyday Value</p>
            <h2 className="mt-3 text-4xl font-black text-primary-foreground md:text-5xl">Refuel from ₦1,000</h2>
            <p className="mt-4 text-primary-foreground/90">Hot, filling and easy on the pocket. Discover affordable meals built for the everyday Nigerian.</p>
            <Link to="/menu" className="mt-8 inline-flex rounded-full bg-foreground px-7 py-3.5 text-sm font-bold text-background hover:bg-secondary hover:text-secondary-foreground">Browse Value Meals</Link>
          </div>
          <div className="pointer-events-none absolute -bottom-10 -right-10 h-72 w-72 rounded-full bg-secondary/40 blur-3xl" />
        </div>
      </section>

      {/* LOCATIONS TEASE */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="flex flex-col items-center text-center">
          <MapPin className="text-secondary" />
          <h2 className="mt-4 text-4xl font-black md:text-5xl">200+ Stores. One Republic.</h2>
          <p className="mt-4 max-w-md text-muted-foreground">Find your nearest Chicken Republic across Nigeria, Ghana and beyond.</p>
          <Link to="/locations" className="mt-8 rounded-full border border-border px-7 py-3.5 text-sm font-bold hover:border-secondary hover:text-secondary">Find a Store</Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
