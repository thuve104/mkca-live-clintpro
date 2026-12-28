import Image from "next/image";

/** A dark section with slanted edges. Its content may spill over the slant onto the white. */
export function Slab({ id, image, edge = "", className = "", children }: {
  id?: string;
  image?: "bg1" | "bg2";
  /** "top" for the first section of a page, "end" for the last. */
  edge?: "" | "top" | "end";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`slab dark-area ${edge} ${className}`}>
      <div className="slab-bg" aria-hidden="true">
        {image && <Image src={`/images/chess/${image}.webp`} alt="" fill sizes="100vw" priority={edge === "top"} />}
      </div>
      {children}
    </section>
  );
}

export function Title({ over, children, text }: { over?: string; children: React.ReactNode; text?: React.ReactNode }) {
  return (
    <div className="text-center">
      {over && <p className="over mb-2">{over}</p>}
      <h2 className="h-lg ruled"><span>{children}</span></h2>
      {text && <div className="lede mx-auto mt-5">{text}</div>}
    </div>
  );
}
