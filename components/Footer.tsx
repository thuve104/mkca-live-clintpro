import Image from "next/image";
import Link from "next/link";
import { AcademyStatus } from "./AcademyStatus";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/tournaments", label: "Tournaments" },
  { href: "/rated-players", label: "Rated Players" },
  { href: "/blog", label: "Blog" },
  { href: "/register/academy", label: "Register" },
];

const PHONES = [
  { name: "Tharsikan V.", tel: "+94753175528", label: "+94 75 317 5528" },
  { name: "Dishanthan V.", tel: "+94775273514", label: "+94 77 527 3514" },
];

const SOCIAL = [
  { name: "Facebook", icon: "fa-facebook-f", href: "https://web.facebook.com/magicalknightchessacademykilinochchi" },
  { name: "TikTok", icon: "fa-tiktok", href: "https://www.tiktok.com/@magical.knight.ch" },
];

export function Footer() {
  return (
    <footer className="slab end dark-area bg-white !pb-8 -mt-px">
      <div className="slab-bg" aria-hidden="true" />
      <div className="wrap">
        <div className="grid gap-12 md:grid-cols-[1.2fr_1.6fr]" id="contact">
          <div>
            <Image src="/images/logo-mark.jpg" alt="Magical Knight Chess Academy" width={88} height={88} className="w-22 h-22 rounded-full mb-5" />
            <p className="lede !max-w-xs">Chess coaching, tournaments and rated players from Kilinochchi, Northern Province.</p>
          </div>
          <div className="grid gap-10 sm:grid-cols-2">
            <div>
              <h2 className="h-md mb-3">Call us</h2>
              {PHONES.map((p) => (
                <a key={p.tel} href={`tel:${p.tel}`} className="block py-1.5 group">
                  <span className="text-xl font-semibold group-hover:text-chess-accent transition-colors">{p.label}</span>
                  <span className="block text-slate-400">{p.name}</span>
                </a>
              ))}
            </div>
            <div>
              <h2 className="h-md mb-3">Visit us</h2>
              <a href="https://maps.app.goo.gl/x7ZbwF4F1dKrmtM37" target="_blank" rel="noopener noreferrer" className="link leading-relaxed">
                Near Fashion Bee, Thirunagar, Kilinochchi
              </a>
              <p className="mt-2 text-slate-300"><AcademyStatus /></p>
            </div>
          </div>
        </div>
        <div className="mt-14 pt-6 border-t border-chess-700 flex flex-wrap items-center justify-between gap-5">
          <nav aria-label="Footer" className="flex flex-wrap items-center text-sm">
            <span className="pr-4 text-slate-400">© {new Date().getFullYear()} MKCA</span>
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="px-4 py-2 border-l border-chess-700 hover:text-chess-accent transition-colors">{l.label}</Link>
            ))}
          </nav>
          <div className="flex gap-3">
            {SOCIAL.map((x) => (
              <a key={x.icon} href={x.href} target="_blank" rel="noopener noreferrer" aria-label={`MKCA on ${x.name}`} className="w-11 h-11 grid place-items-center text-xl border-2 border-chess-700 hover:border-chess-accent hover:text-chess-accent transition-colors">
                <i className={`fab ${x.icon}`} aria-hidden="true"></i>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
