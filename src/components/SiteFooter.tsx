import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Twitter } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-card/50">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-primary text-lg font-black text-primary-foreground">CR</span>
            <span className="text-lg font-extrabold">Chicken Republic</span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">Soulfully spiced. Seriously loved. Africa's fastest-growing QSR, proudly Nigerian since 2004.</p>
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-secondary">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/menu" className="hover:text-foreground">Menu</Link></li>
            <li><Link to="/locations" className="hover:text-foreground">Locations</Link></li>
            <li><Link to="/about" className="hover:text-foreground">About</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-secondary">Order</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>RepublicDash App</li>
            <li>Chowdeck</li>
            <li>Glovo</li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-secondary">Follow</h4>
          <div className="mt-4 flex gap-3">
            <a href="#" className="grid h-10 w-10 place-items-center rounded-full border border-border hover:border-primary hover:text-primary"><Instagram size={18} /></a>
            <a href="#" className="grid h-10 w-10 place-items-center rounded-full border border-border hover:border-primary hover:text-primary"><Facebook size={18} /></a>
            <a href="#" className="grid h-10 w-10 place-items-center rounded-full border border-border hover:border-primary hover:text-primary"><Twitter size={18} /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-border/60 px-6 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Chicken Republic · A Food Concepts Plc Brand
      </div>
    </footer>
  );
}