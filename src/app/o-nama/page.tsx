import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, Leaf, Sun, Users } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "O nama — OPG Pavlović Cvijeće Zagreb",
  description:
    "Upoznajte obitelj Pavlović i našu priču o uzgoju cvijeća i povrća u Zagrebu već više od 25 godina.",
};

const values = [
  {
    icon: Heart,
    title: "Ljubav prema prirodi",
    description:
      "Svaka biljka je uzgojena s pažnjom i ljubavlju. Naša strast prema cvijeću traje generacijama.",
    color: "bg-rose-100 text-rose-500",
  },
  {
    icon: Leaf,
    title: "Ekološki pristup",
    description:
      "Koristimo prirodne metode uzgoja, minimiziramo kemikalije i brinemo o okolišu.",
    color: "bg-green-100 text-green-600",
  },
  {
    icon: Sun,
    title: "Sezonska svježina",
    description:
      "Naša ponuda prati ritam prirode — svaki tjedan nova svježa roba ravno iz plastenika.",
    color: "bg-yellow-100 text-yellow-600",
  },
  {
    icon: Users,
    title: "Obiteljski posao",
    description:
      "Cijela obitelj sudjeluje u uzgoju — od sjetve do prodaje. Time se ponosimo.",
    color: "bg-purple-100 text-purple-600",
  },
];

export default function ONamaPage() {
  return (
    <>
      {/* HERO — pogled iz plastenika */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/photos/slikaPlastenika.jpg"
            alt="Unutrašnjost plastenika OPG Pavlović"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-green-900/80 via-green-800/60 to-green-900/80" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 text-white text-sm font-semibold mb-6">
            🌿 Naša priča
          </span>
          <h1 className="font-[family-name:var(--font-playfair)] text-5xl sm:text-6xl font-bold text-white mb-6">
            O nama
          </h1>
          <p className="text-green-100 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto">
            OPG Pavlović je obiteljsko gospodarstvo iz Žitnjaka, Zagreb —
            posvećeno uzgoju prekrasnog cvijeća već više od dvadeset pet godina.
          </p>
        </div>
      </section>

      {/* STORY */}
      <section className="py-20 bg-[#fffdf8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-rose-500 font-semibold text-sm uppercase tracking-widest">
                Naša priča
              </span>
              <h2 className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-gray-900 mt-2 mb-6">
                Generacije ljubavi prema cvijeću
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  OPG Pavlović je obiteljsko poljoprivredno gospodarstvo smješteno u
                  Žitnjaku, jednom od zelenih kutaka Zagreba. U našim plastenicima
                  uzgajamo cvijeće i presadnice već generacijama — s istom strašću
                  i predanošću od samog početka.
                </p>
                <p>
                  U tri naša plastenika svake sezone nicaju stotine vrsta cvijeća:
                  od šarenih pelargonijuma i petunijuma za balkone, do dalija, kadifi,
                  primula i veličanstvenih krizantema koje krase jesenske vrtove
                  diljem Zagreba.
                </p>
                <p>
                  Posebno nam je drago vidjeti kako se naši kupci vraćaju svake
                  sezone — ponekad donoseći i svoju djecu da odaberu omiljenu biljku.
                  To je najljepša potvrda da radimo pravu stvar.
                </p>
              </div>
              <Link
                href="/ponuda"
                className="mt-8 inline-flex items-center gap-2 px-7 py-3 rounded-full bg-green-700 hover:bg-green-800 text-white font-semibold transition-all duration-200 hover:scale-105 shadow-md"
              >
                Pogledajte ponudu <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                {/* Visoka slika lijevo — pogled unutar plastenika s kupcima */}
                <div className="relative rounded-2xl overflow-hidden shadow-md row-span-2" style={{ aspectRatio: "2/3" }}>
                  <Image
                    src="/photos/492097324_1192369445679712_8088075998370603560_n.jpg"
                    alt="Kupci u plasteniku"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative rounded-2xl overflow-hidden shadow-md aspect-square">
                  <Image
                    src="/photos/492045015_1192370059012984_3453120088979653167_n.jpg"
                    alt="Pelargonijumi u plasteniku"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative rounded-2xl overflow-hidden shadow-md aspect-square">
                  <Image
                    src="/photos/481202051_1145346190382038_2255244423330430427_n.jpg"
                    alt="Krizanteme u plasteniku"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PLASTENICI showcase */}
      <section className="py-16 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-rose-500 font-semibold text-sm uppercase tracking-widest">
              Naši plastenici
            </span>
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-gray-900 mt-2">
              Tri plastenika puna života
            </h2>
            <p className="text-gray-500 mt-3 max-w-lg mx-auto">
              Naši plastenici dom su tisućama biljaka kroz cijelu godinu —
              od proljetnih presadnica do jesenskih krizantema.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md group">
              <Image
                src="/photos/slikaPlastenika.jpg"
                alt="Plastenik 1 — balkonsko cvijeće"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <p className="absolute bottom-4 left-4 text-white font-semibold text-lg">Plastenik 1</p>
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md group">
              <Image
                src="/photos/SlikaPlastenika2.jpg"
                alt="Plastenik 2 — pelargonijumi"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <p className="absolute bottom-4 left-4 text-white font-semibold text-lg">Plastenik 2</p>
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md group">
              <Image
                src="/photos/SlikaPlastenika3.jpg"
                alt="Plastenik 3 — krizanteme"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <p className="absolute bottom-4 left-4 text-white font-semibold text-lg">Plastenik 3 — Krizanteme</p>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="py-20 bg-[#fffdf8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-rose-500 font-semibold text-sm uppercase tracking-widest">
              Naše vrijednosti
            </span>
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-gray-900 mt-2">
              U što vjerujemo
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-rose-50 hover:shadow-md transition-shadow text-center"
                >
                  <div
                    className={`w-14 h-14 rounded-2xl ${value.color} flex items-center justify-center mx-auto mb-4`}
                  >
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">{value.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-16 bg-green-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { number: "25+", label: "Godina iskustva" },
              { number: "3", label: "Plastenika" },
              { number: "1000+", label: "Zadovoljnih kupaca" },
              { number: "4.9★", label: "Prosječna ocjena" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-yellow-300">
                  {stat.number}
                </p>
                <p className="text-green-200 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
