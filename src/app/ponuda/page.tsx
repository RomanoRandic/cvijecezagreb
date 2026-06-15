import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ponuda — OPG Pavlović Cvijeće Zagreb",
  description:
    "Pelargonijumi, petunijumi, begonijumi, primule, krizanteme, kadife i presadnice — pogledajte našu sezonu ponudu.",
};

const categories = [
  {
    id: "pelargonijumi",
    title: "Pelargonijumi",
    emoji: "🌺",
    color: "bg-rose-500",
    lightColor: "bg-rose-50",
    description:
      "Naš zaštitni znak! Pelargonijumi su najpopularniji balkonski cvjetovi — robusni, dugo cvjetaju i dolaze u bogatom izboru boja. Sami ih uzgajamo u plastenicima od ranog proljeća.",
    items: [
      {
        name: "Crveni pelargonijumi",
        image: "/photos/490280193_1183241776592479_1910498857214684521_n.jpg",
      },
      {
        name: "Pelargonijumi u plasteniku",
        image: "/photos/492045015_1192370059012984_3453120088979653167_n.jpg",
      },
    ],
  },
  {
    id: "balkonsko",
    title: "Balkonsko cvijeće",
    emoji: "🌸",
    color: "bg-pink-500",
    lightColor: "bg-pink-50",
    description:
      "Petunijumi, begonijumi, impatiens, kadife i ostalo balkonsko cvijeće u svim bojama. Sve uzgojeno u našim plastenicima i spremno za vaš balkon.",
    items: [
      {
        name: "Petunijumi zvjezdasti",
        image: "/photos/480921369_1147969783453012_4387526702052912468_n.jpg",
      },
      {
        name: "Begonijumi crveni i bijeli",
        image: "/photos/176354248_2634554526842124_8973170756129181613_n.jpg",
      },
      {
        name: "Begonijumi ružičasti",
        image: "/photos/475924006_3589388094692091_6220013583092102137_n.jpg",
      },
      {
        name: "Impatiens (Nona Marta)",
        image: "/photos/492097324_1192369445679712_8088075998370603560_n.jpg",
      },
    ],
  },
  {
    id: "kadife",
    title: "Kadife (Tagetes)",
    emoji: "🌼",
    color: "bg-orange-500",
    lightColor: "bg-orange-50",
    description:
      "Žarke kadife u žutoj i narančastoj boji — otporne, dugotrajne i idealne za rubnjake, balkone i vrtove. Odbijaju štetnike prirodnim putem.",
    items: [
      {
        name: "Kadife žuto-narančaste",
        image: "/photos/476611519_1137241541192503_3691367535733969591_n.jpg",
      },
      {
        name: "Kadife u plasteniku",
        image: "/photos/492674186_1192369122346411_7113400837400605140_n.jpg",
      },
    ],
  },
  {
    id: "jagorcevinePrimule",
    title: "Jagorčevine & Primule",
    emoji: "🌷",
    color: "bg-purple-500",
    lightColor: "bg-purple-50",
    description:
      "Šarene proljetne jagorčevine (primule) koje najavljuju proljeće — dolaze u svim bojama od bijele do tamnoplavih i bordo. Idealne za balkone i vrtove u rano proljeće.",
    items: [
      {
        name: "Šarene primule — mix boja",
        image: "/photos/475327625_3587344108229823_5711662549507329134_n.jpg",
      },
      {
        name: "Primule — mix u gredici",
        image: "/photos/486380149_1169373044646019_5671998958803926105_n.jpg",
      },
      {
        name: "Primula ružičasto-crvena",
        image: "/photos/480725429_1146801296903194_2177827842126033771_n.jpg",
      },
      {
        name: "Primula crveno-bijelo-žuta",
        image: "/photos/481315760_1152722672977723_3780520589937765079_n.jpg",
      },
      {
        name: "Primula bordo s bijelim",
        image: "/photos/495882382_3677855822511984_4271638402631788812_n.jpg",
      },
      {
        name: "Primula tamno-plava",
        image: "/photos/496045572_3677855682511998_5905113163095125535_n.jpg",
      },
    ],
  },
  {
    id: "krizanteme",
    title: "Krizanteme",
    emoji: "🌻",
    color: "bg-yellow-500",
    lightColor: "bg-yellow-50",
    description:
      "Veličanstvene jesenski krizanteme — bijele i žute, uzgojene u posebnom plasteniku. Idealne za groblja, vrtove i balkone u jesen. Dostupne od kolovoza do studenog.",
    items: [
      {
        name: "Žute i bijele krizanteme — plastenik",
        image: "/photos/SlikaPlastenika3.jpg",
      },
      {
        name: "Bijele krizanteme — pogled",
        image: "/photos/481202051_1145346190382038_2255244423330430427_n.jpg",
      },
      {
        name: "Bijele krizanteme — makro",
        image: "/photos/480976852_1149160536667270_920646253131561418_n.jpg",
      },
    ],
  },
  {
    id: "ostalo",
    title: "Dalije & Ranunkulusi",
    emoji: "🌹",
    color: "bg-fuchsia-500",
    lightColor: "bg-fuchsia-50",
    description:
      "Raskošna dalija ružičaste boje i narančasti ranunkulusi — pravo malo čudo za svaki vrt. Dostupni u proljetnoj sezoni.",
    items: [
      {
        name: "Dalija ružičasta",
        image: "/photos/480853401_1147969823453008_5229494985663435487_n.jpg",
      },
      {
        name: "Ranunkulusi narančasti",
        image: "/photos/86971023_2311018532529060_4048048067079831552_n.jpg",
      },
    ],
  },
];

export default function PonudaPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/photos/475327625_3587344108229823_5711662549507329134_n.jpg"
            alt="Šarene primule OPG Pavlović"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-orange-900/70 via-orange-800/50 to-orange-900/70" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 text-white text-sm font-semibold mb-6">
            🌷 Sezonska ponuda
          </span>
          <h1 className="font-[family-name:var(--font-playfair)] text-5xl sm:text-6xl font-bold text-white mb-6">
            Naša ponuda
          </h1>
          <p className="text-orange-100 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto">
            Svježe uzgojeno cvijeće iz naših plastenika — direktno do vas.
            Posjetite nas i pronađite savršenu biljku za vaš prostor.
          </p>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-20 bg-[#fffdf8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {categories.map((cat, idx) => (
            <div
              key={cat.id}
              id={cat.id}
              className="scroll-mt-20"
            >
              {/* Header */}
              <div className={`inline-flex items-center gap-3 px-5 py-2.5 rounded-2xl ${cat.lightColor} mb-6`}>
                <span className="text-3xl">{cat.emoji}</span>
                <h2 className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-gray-900">
                  {cat.title}
                </h2>
              </div>

              <div className={`flex flex-col ${idx % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-10 items-start`}>
                {/* Text */}
                <div className="flex-shrink-0 lg:w-72">
                  <p className="text-gray-600 leading-relaxed mb-6 text-base">
                    {cat.description}
                  </p>
                  <a
                    href="tel:+385922041432"
                    className={`inline-flex items-center gap-2 px-6 py-3 rounded-full ${cat.color} hover:opacity-90 text-white font-semibold transition-all hover:scale-105 shadow-md`}
                  >
                    <Phone className="w-4 h-4" />
                    Pitajte o dostupnosti
                  </a>
                </div>

                {/* Photo grid */}
                <div className={`flex-1 grid gap-3 ${cat.items.length === 2 ? "grid-cols-2" : cat.items.length === 3 ? "grid-cols-3" : "grid-cols-2 sm:grid-cols-3"}`}>
                  {cat.items.map((item) => (
                    <div
                      key={item.name}
                      className="relative overflow-hidden rounded-2xl shadow-md group aspect-square"
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <p className="absolute bottom-3 left-3 right-3 text-white font-semibold text-sm leading-tight">
                        {item.name}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {idx < categories.length - 1 && (
                <div className="mt-16 border-b border-gray-100" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-green-700 to-emerald-800 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-white mb-4">
            Niste sigurni što vam treba?
          </h2>
          <p className="text-green-100 text-lg mb-8">
            Nazovite nas ili nas posjetite — s radošću ćemo vam pomoći odabrati
            pravo cvijeće za vaš prostor.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+385922041432"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white text-green-700 font-semibold text-lg hover:bg-green-50 transition-colors shadow-lg"
            >
              <Phone className="w-5 h-5" />
              092 204 1432
            </a>
            <Link
              href="/kontakt"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border-2 border-white text-white font-semibold text-lg hover:bg-white/10 transition-colors"
            >
              Pronađite nas
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
