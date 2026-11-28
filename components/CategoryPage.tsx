import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { getCategory, HUBS, PRICE_NOTE_EXACT, type Category, type Item, type Slug } from "@/lib/catalog";
import { SITE, waLink } from "@/lib/site";
import LocalSeo from "./LocalSeo";
import { WhatsAppIcon } from "./Icons";
import {
  CallButton,
  CategoryVisual,
  MaxButton,
  Kicker,
  ParallaxImage,
  RelatedTile,
  StatusBadge,
  WhatsAppButton,
  WRAP,
} from "./ui";

export function categoryMetadata(slug: Slug): Metadata {
  const c = getCategory(slug);
  return {
    title: c.seoTitle,
    description: c.seoDescription,
    alternates: { canonical: `/${c.slug}` },
    openGraph: { title: c.seoTitle, description: c.seoDescription },
  };
}

export default function CategoryPage({ slug }: { slug: Slug }) {
  const c = getCategory(slug);
  const hub = HUBS[c.hub];
  const related = c.related.map(getCategory);
  const gallery = c.photos?.slice(1) ?? [];

  return (
    <>
      {/* Сцена: заголовок и главное фото */}
      <section className="bg-graphite text-white">
        <div className="grid grid-cols-1 lg:min-h-[78svh] lg:grid-cols-12">
          <div className="relative h-[44svh] min-h-[280px] lg:order-last lg:col-span-5 lg:h-auto">
            <CategoryVisual
              category={c}
              tone="dark"
              preload
              speed={0.08}
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="h-full w-full"
            />
          </div>
          <div className="flex min-w-0 flex-col justify-center px-5 py-14 sm:px-8 lg:col-span-7 lg:py-20 lg:pr-12 lg:pl-[max(3rem,calc((100vw-1360px)/2+3rem))]">
            <nav aria-label="Навигация" className="flex flex-wrap gap-x-2 text-sm text-white/55">
              <Link href="/" className="hover:text-white">Главная</Link>
              <span aria-hidden>/</span>
              <Link href={`/${hub.key}`} className="hover:text-white">{hub.label}</Link>
              <span aria-hidden>/</span>
              <span className="text-white/85">{c.title}</span>
            </nav>
            <h1 className="mt-8">
              <span className="mb-5 block text-base font-medium text-white/60">{SITE.name}</span>
              <span className="display block text-[8.6vw] sm:text-[clamp(2.7rem,6.6vw,4.4rem)] lg:text-[clamp(2.7rem,4.6vw,5rem)]">{c.h1}</span>
            </h1>
            <StatusBadge status={c.status} tone="dark" className="mt-8 self-start" />
            <div className="mt-6 max-w-xl space-y-3 text-lg leading-relaxed text-white/75">
              {c.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            {c.terms && (
              <ul className="mt-6 flex flex-wrap gap-2.5">
                {c.terms.map((t) => (
                  <li key={t} className="rounded-full bg-white/10 px-4 py-2 text-base font-medium text-white">
                    {t}
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <CallButton />
              <MaxButton tone="dark" />
              <WhatsAppButton tone="dark" label="WhatsApp" text={`Здравствуйте, ${SITE.firstName}! Интересует: ${c.title.toLowerCase()}.`} />
            </div>
          </div>
        </div>
      </section>

      {/* Дополнительные фото: соседние картинки едут с разной скоростью */}
      {gallery.length > 0 && (
        <section className="py-16 md:py-24">
          <div className={`${WRAP} grid grid-cols-2 gap-4 md:gap-8`}>
            {gallery.map((p, i) => (
              <div key={p.alt} data-reveal className={i % 2 ? "md:mt-24" : ""}>
                <ParallaxImage
                  src={p.src}
                  alt={p.alt}
                  speed={i % 2 ? 0.14 : 0.05}
                  sizes="(min-width: 768px) 45vw, 50vw"
                  className="aspect-[3/4] rounded-2xl shadow-soft"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Ассортимент */}
      <section id="assortiment" className="scroll-mt-20 py-20 md:py-28">
        <div className={WRAP}>
          <div data-reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="display min-w-0 text-[10.5vw] text-graphite sm:text-[clamp(2.6rem,6vw,4.8rem)] lg:col-span-7">
              {c.assortment === "chips" ? "Что можно заказать" : "Ассортимент"}
            </h2>
            <p className="text-lg text-ink/70 lg:col-span-5">{priceNote(c)}</p>
          </div>
          {c.assortment === "chips" ? <Chips c={c} /> : <Table c={c} />}
        </div>
      </section>

      {/* Доставка */}
      <section className="bg-sand py-20 md:py-28">
        <div className={`${WRAP} grid gap-10 lg:grid-cols-12`}>
          <h2 data-reveal className="display text-[clamp(2.6rem,6vw,4.8rem)] text-graphite lg:col-span-4">
            Доставка
          </h2>
          <ul className="border-t border-graphite/15 lg:col-span-8">
            {c.delivery.map((d, i) => (
              <li
                key={d}
                data-reveal
                style={{ "--d": `${i * 80}ms` } as CSSProperties}
                className="grid grid-cols-[3rem_1fr] gap-4 border-b border-graphite/15 py-6 text-lg text-ink md:text-xl"
              >
                <span className="text-sm text-steel">{String(i + 1).padStart(2, "0")}</span>
                {d}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <LocalSeo slug={c.slug} />

      {/* Соседние направления */}
      <section className="py-20 md:py-28">
        <div className={WRAP}>
          <Kicker>{SITE.name}</Kicker>
          <h2 className="display mt-3 text-[clamp(2.4rem,5vw,4rem)] text-graphite">Ещё у меня</h2>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <div key={r.slug} data-reveal>
                <RelatedTile category={r} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function PriceRequest({ name }: { name: string }) {
  return (
    <a
      href={waLink(`Здравствуйте, ${SITE.firstName}! Нужна цена с доставкой: ${name}. Количество: . Куда: .`)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold whitespace-nowrap text-graphite shadow-soft transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-lift"
    >
      <WhatsAppIcon className="size-4 shrink-0 text-stock" />
      Запросить цену с доставкой
    </a>
  );
}

// Подпись над ассортиментом: точные цены есть только там, где они реально указаны
function isQuotedPrice(price?: string) {
  const value = price?.trim();
  return Boolean(value) && value !== "по телефону" && !value!.includes("[");
}

function priceNote(c: Category) {
  const quoted = c.items.filter((i) => isQuotedPrice(i.price));
  if (c.assortment === "table" && quoted.length === c.items.length) {
    return "Цены за упаковку или штуку. Итог с доставкой посчитаю по вашему адресу.";
  }
  if (c.assortment === "table" && quoted.length === 0) {
    return "Цену назову по телефону: зависит от размера, цвета и объёма.";
  }
  if (c.assortment === "table") return "Где цена не указана, её назову по телефону. " + PRICE_NOTE_EXACT;
  if (c.assortment === "noPrice") {
    return "Стоимость каждой позиции уточняйте по телефону. Итоговую цену с доставкой рассчитаю по вашему адресу.";
  }
  return `Стоимость уточняйте по телефону. ${PRICE_NOTE_EXACT}`;
}

function PriceTag({ price }: { price: string }) {
  const value = price.trim() || "по телефону";
  return <span className="price inline-flex max-w-full rounded-lg bg-sand px-3 py-2 text-[clamp(1rem,4vw,1.3rem)] text-graphite md:text-[1.35rem]">{value}</span>;
}

// Варианты плашками, без таблицы
function Chips({ c }: { c: Category }) {
  return (
    <div data-reveal className="mt-12">
      <ul className="flex flex-wrap gap-3">
        {c.items.map((item) => (
          <li key={item.name} className="rounded-full bg-white px-5 py-3 text-lg font-medium text-graphite shadow-soft">
            {item.name}
          </li>
        ))}
      </ul>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <PriceRequest name={c.title} />
      </div>
    </div>
  );
}

function Thumb({ item }: { item: Item }) {
  if (!item.photo) return null;
  return (
    <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-white shadow-soft md:size-24">
      <Image src={item.photo} alt={item.name} fill placeholder="blur" sizes="96px" className="object-contain p-1.5" />
    </div>
  );
}

function Table({ c }: { c: Category }) {
  const withPrice = c.assortment !== "chips";
  const withPhotos = c.items.some((i) => i.photo);
  return (
    <>
      {/* Таблица на компьютере */}
      <div data-reveal className="mt-14 hidden overflow-x-auto xl:block">
        <table className="w-full min-w-[920px] text-left">
          <thead className="border-b-2 border-graphite text-sm text-steel">
            <tr>
              {withPhotos && <th className="py-4 pr-6"><span className="sr-only">Фото</span></th>}
              <th className="py-4 pr-6 font-medium">Наименование</th>
              <th className="py-4 pr-6 font-medium">Характеристики</th>
              <th className="py-4 pr-6 font-medium">Наличие</th>
              {withPrice && <th className="w-px py-4 pr-6 font-medium whitespace-nowrap">Цена</th>}
              <th className="w-px py-4"><span className="sr-only">Запрос</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {c.items.map((item, i) => (
              <tr key={i} className="transition-colors duration-200 hover:bg-white">
                {withPhotos && <td className="py-4 pr-6 pl-2"><Thumb item={item} /></td>}
                <td className={`py-6 pr-6 text-lg font-semibold text-graphite ${withPhotos ? "" : "pl-2"}`}>{item.name}</td>
                <td className="py-6 pr-6 text-ink/75">{item.spec}</td>
                <td className="py-6 pr-6"><StatusBadge status={item.status ?? c.status} className="text-xs whitespace-nowrap" /></td>
                {withPrice && (
                  <td className="w-px py-6 pr-8 align-middle whitespace-nowrap">
                    <PriceTag price={item.price?.trim() || "по телефону"} />
                  </td>
                )}
                <td className="w-px py-6 pr-2 text-right whitespace-nowrap"><PriceRequest name={item.name} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Список на телефоне и планшете: цена отдельной строкой, не рядом с фото */}
      <ul className="mt-10 divide-y divide-line border-y border-line xl:hidden">
        {c.items.map((item, i) => (
          <li key={i} className="py-7">
            <div className="flex gap-4">
              <Thumb item={item} />
              <div className="min-w-0 flex-1">
                <p className="text-lg font-semibold leading-snug text-graphite">{item.name}</p>
                {item.spec ? <p className="mt-1.5 text-base leading-relaxed text-ink/75">{item.spec}</p> : null}
                <StatusBadge status={item.status ?? c.status} className="mt-3 text-xs" />
              </div>
            </div>
            {withPrice ? (
              <p className="mt-4">
                <PriceTag price={item.price?.trim() || "по телефону"} />
              </p>
            ) : null}
            <div className="mt-4">
              <PriceRequest name={item.name} />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
