import Image from "next/image";

type Props = {
  title: string;
  org: string;
  location: string;
  from: string;
  to: string;
  icon?: string;
  children: React.ReactNode;
};

export default function Entry({ title, org, location, from, to, icon, children }: Props) {
  return (
    <article className="flex gap-4 border-t border-line py-5 first:border-t-0 first:pt-0 last:pb-0">
      {icon ? (
        <Image
          src={`/icons/${icon}`}
          alt=""
          width={88}
          height={88}
          className="h-11 w-11 shrink-0 rounded-full border border-line bg-ivory object-cover"
        />
      ) : (
        <span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-wine font-serif text-sm text-ivory">
          LP
        </span>
      )}
      <div className="min-w-0 flex-1">
        <p className="label">
          {from} – {to}
        </p>
        <h3 className="mt-1 font-serif text-xl leading-snug">{title}</h3>
        <p className="text-sm text-smoke">
          {org} · {location}
        </p>
        <div className="mt-3 text-sm leading-relaxed text-ivory/85">{children}</div>
      </div>
    </article>
  );
}
