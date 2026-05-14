import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import burger from "@/assets/menu-burger.jpg";
import pot from "@/assets/menu-pot.jpg";
import wrap from "@/assets/menu-wrap.jpg";
import bucket from "@/assets/menu-bucket.jpg";
import hero from "@/assets/hero-chicken.jpg";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — Chicken Republic" },
      { name: "description", content: "Explore the full Chicken Republic menu: spiced fried chicken, rotisserie, pot meals, ChickWhizz wraps, burgers and value combos." },
    ],
  }),
  component: MenuPage,
});

const categories = ["All", "Spiced Chicken", "Pot Meals", "Wraps & Burgers", "Value Meals"] as const;

const items = [
  { cat: "Spiced Chicken", name: "Soulfully Spiced — 2pc", desc: "Two pieces of our legendary spiced chicken with sides", price: "₦2,400", img: hero },
  { cat: "Spiced Chicken", name: "Family Bucket", desc: "10 pieces, perfect for sharing", price: "₦9,800", img: bucket },
  { cat: "Spiced Chicken", name: "Spicy Wings (6pc)", desc: "Hot, sticky and crispy", price: "₦3,200", img: hero },
  { cat: "Pot Meals", name: "Refuel Max", desc: "Half rotisserie + jollof + plantain", price: "₦4,500", img: pot },
  { cat: "Pot Meals", name: "Pot Lovers Jollof", desc: "Smoky jollof topped with grilled chicken", price: "₦3,200", img: pot },
  { cat: "Wraps & Burgers", name: "Chief Burger", desc: "Crispy fillet with our special sauce", price: "₦2,800", img: burger },
  { cat: "Wraps & Burgers", name: "Big Whizz", desc: "Double-stacked wrap loaded with chicken", price: "₦2,400", img: wrap },
  { cat: "Wraps & Burgers", name: "ChickWhizz Classic", desc: "Hand-rolled in Nigerian flatbread", price: "₦1,950", img: wrap },
  { cat: "Value Meals", name: "Refuel Mini", desc: "Jollof + 1pc chicken", price: "₦1,500", img: pot },
  { cat: "Value Meals", name: "Snack Pack", desc: "Spiced chicken + chips", price: "₦1,000", img: hero },
  { cat: "Value Meals", name: "ChickFun Combo", desc: "ChickWhizz + drink", price: "₦2,200", img: wrap },
  { cat: "Value Meals", name: "Smart Lunch", desc: "Rice + drumstick + drink", price: "₦1,800", img: pot },
];

function MenuPage() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const filtered = active === "All" ? items : items.filter((i) => i.cat === active);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <section className="border-b border-border bg-card/40">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <p className="text-sm font-bold uppercase tracking-wider text-secondary">The Menu</p>
          <h1 className="mt-3 text-5xl font-black md:text-6xl">Built to be devoured.</h1>
          <p className="mt-4 max-w-xl text-muted-foreground">From soulfully spiced chicken to pot-perfect jollof — every bite is unmistakably Chicken Republic.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                active === c ? "bg-primary text-primary-foreground" : "border border-border text-muted-foreground hover:border-primary hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((m) => (
            <article key={m.name} className="group overflow-hidden rounded-3xl border border-border bg-card transition hover:-translate-y-1 hover:border-primary/60">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={m.img} alt={m.name} loading="lazy" width={800} height={600} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
              </div>
              <div className="p-6">
                <span className="text-[10px] font-bold uppercase tracking-wider text-secondary">{m.cat}</span>
                <h3 className="mt-2 text-xl font-bold">{m.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{m.desc}</p>
                <div className="mt-5 flex items-center justify-between">
                  <span className="text-xl font-black text-secondary">{m.price}</span>
                  <button className="rounded-full bg-primary px-4 py-2 text-xs font-bold text-primary-foreground hover:scale-105">Add to Order</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}