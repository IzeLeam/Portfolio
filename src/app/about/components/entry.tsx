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
          className="h-11 w-11 shrink-0 rounded-full bg-parchment object-cover"
        />
      ) : (
        <span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-brass/50 bg-green-700 font-serif text-lg font-semibold text-brass">
          LP
        </span>
      )}
      <div className="min-w-0 flex-1">
        <h3 className="font-serif text-2xl font-semibold leading-snug">{title}</h3>
        <p className="text-smoke">
          {org}, {location}
        </p>
        <p className="text-sm text-smoke">
          {from} – {to}
        </p>
        <div className="mt-3 leading-relaxed text-parchment/85">{children}</div>
      </div>
    </article>
  );
}
