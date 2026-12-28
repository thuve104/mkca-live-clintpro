import Image from "next/image";
import { Slab } from "./Slab";

const ART = {
  wood: { w: 1393, h: 861 },
  pale: { w: 1304, h: 939 },
  kings: { w: 1400, h: 1100 },
  knights: { w: 1200, h: 1080 },
};

export function PageHero({ over, title, children, art, bg = "bg1" }: {
  over: string;
  title: string;
  children: React.ReactNode;
  art: keyof typeof ART;
  bg?: "bg1" | "bg2";
}) {
  return (
    <Slab edge="top" image={bg} className="!pt-32 lg:!pt-40">
      <div className="wrap grid gap-10 lg:grid-cols-[1.1fr_1fr] items-center">
        <div className="enter">
          <p className="over mb-3">{over}</p>
          <h1 className="h-xl !text-[clamp(2.3rem,5vw,4.4rem)]">{title}</h1>
          <div className="lede mt-5">{children}</div>
        </div>
        <Image src={`/images/chess/${art}.webp`} alt="" width={ART[art].w} height={ART[art].h} priority sizes="(min-width: 1024px) 45vw, 90vw"
          className="w-full max-w-[36rem] mx-auto lg:-mb-16 animate-fade-in-up" />
      </div>
    </Slab>
  );
}
