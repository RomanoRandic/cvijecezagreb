import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star, MapPin, Phone, Clock } from "lucide-react";

const categories = [
  {
    title: "Pelargonijumi",
    description: "Bogati, crveni i ružičasti pelargonijumi za balkone i vrtove.",
    image: "/photos/490280193_1183241776592479_1910498857214684521_n.jpg",
    color: "from-rose-500 to-red-700",
  },
  {
    title: "Petunijumi & Begonijumi",
    description: "Šareni petunijumi, begonijumi i balkonsko cvijeće svih boja.",
    image: "/photos/492097324_1192369445679712_8088075998370603560_n.jpg",
    color: "from-pink-500 to-purple-700",
  },
  {
    title: "Jagorčevine & Primule",
    description: "Šarene proljetne jagorčevine u svim bojama duge.",
    image: "/photos/475327625_3587344108229823_5711662549507329134_n.jpg",
    color: "from-yellow-400 to-orange-600",
  },
  {
    title: "Krizanteme",
    description: "Žute i bijele krizanteme, uzgojene u našim plastenicima.",
    image: "/photos/SlikaPlastenika3.jpg",
    color: "from-yellow-300 to-amber-500",
  },
];

const reviews = [
  {
    name: "Biljana E.",
    text: "Jako ljubazni, strpljivi i uslužni ljudi koji znaju svoj posao. Veliki izbor cvijeća i povrća, a cijene poprilično povoljne!",
    rating: 5,
  },
  {
    name: "Nataša Č.",
    text: "Super usluga, kvaliteta i povoljna cijena, jedna divna, prekrasna obitelj koja se trudi i živi od svog rada, sve pohvale i podrška!",
    rating: 5,
  },
  {
    name: "Dubravka H.",
    text: "Veliki izbor cvijeća i povrća, srdačni i uslužni vlasnici, pristupačne cijene. Jako zadovoljni kupovinom.",
    rating: 5,
  },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/photos/SlikaPlastenika2.jpg"
            alt="Plastenik OPG Pavlović pun cvijeća"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/40 to-black/10" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-1.5 rounded-full bg-rose-500/90 text-white text-sm font-semibold mb-6 tracking-wide">
              🌸 Rasadnik u Žitnjaku, Zagreb
            </span>
            <h1 className="font-[family-name:var(--font-playfair)] text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
              Cvijeće koje
              <span className="text-yellow-300"> oduševljava</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-200 mb-8 leading-relaxed">
              Balkonsko i vrtno cvijeće, krizanteme, kadife i presadnice —
              sve uzgojeno s ljubavlju na obiteljskom rasadniku OPG Pavlović.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/ponuda"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-rose-500 hover:bg-rose-600 text-white font-semibold text-lg transition-all duration-200 shadow-lg hover:shadow-rose-500/30 hover:scale-105"
              >
                Pogledajte ponudu
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/kontakt"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white font-semibold text-lg transition-all duration-200 border border-white/40"
              >
                Pronađite nas
                <MapPin className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Floating info bar */}
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white/95 backdrop-blur-sm rounded-t-2xl shadow-xl px-6 py-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-rose-500" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium">Adresa</p>
                  <p className="text-sm font-semibold text-gray-800">Racka ulica 6, Zagreb</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium">Telefon</p>
                  <a href="tel:+385922041432" className="text-sm font-semibold text-gray-800 hover:text-green-600">
                    092 204 1432
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-yellow-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium">Radno vrijeme</p>
                  <p className="text-sm font-semibold text-gray-800">Pon–Pet 8–18 · Sub 8–15</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-20 bg-[#fffdf8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-rose-500 font-semibold text-sm uppercase tracking-widest">Naša ponuda</span>
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl font-bold text-gray-900 mt-2">
              Što možete pronaći kod nas?
            </h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto">
              Svake sezone nudimo bogat izbor svježeg cvijeća uzgojenog u
              našim plastenicima — direktno do vas.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.title}
                href="/ponuda"
                className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="aspect-[3/4] relative">
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${cat.color} opacity-50 group-hover:opacity-65 transition-opacity`} />
                  <div className="absolute inset-0 p-5 flex flex-col justify-end">
                    <h3 className="text-white font-bold text-xl font-[family-name:var(--font-playfair)]">
                      {cat.title}
                    </h3>
                    <p className="text-white/85 text-sm mt-1 line-clamp-2">
                      {cat.description}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/ponuda"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-green-700 hover:bg-green-800 text-white font-semibold transition-all duration-200 hover:scale-105 shadow-md"
            >
              Cijela ponuda <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY US — slike iz plastenika */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                {/* Velika slika lijevo */}
                <div className="relative rounded-2xl overflow-hidden shadow-md row-span-2 aspect-[2/3]">
                  <Image
                    src="/photos/slikaPlastenika.jpg"
                    alt="Pogled unutar plastenika"
                    fill
                    className="object-cover"
                  />
                </div>
                {/* Dvije male desno */}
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
                    src="/photos/176354248_2634554526842124_8973170756129181613_n.jpg"
                    alt="Begonijumi"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-yellow-400 rounded-2xl p-5 shadow-lg">
                <p className="text-3xl font-bold text-yellow-900">25+</p>
                <p className="text-yellow-800 text-sm font-medium">godina iskustva</p>
              </div>
            </div>

            <div>
              <span className="text-rose-500 font-semibold text-sm uppercase tracking-widest">
                Zašto mi?
              </span>
              <h2 className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-gray-900 mt-2 mb-6">
                Obiteljska priča iz srca Zagreba
              </h2>
              <div className="space-y-5">
                {[
                  {
                    emoji: "🌱",
                    title: "Vlastiti uzgoj u plastenicima",
                    desc: "Sve uzgajamo sami u tri naša plastenika — bez posrednika, svježe i zdravo.",
                  },
                  {
                    emoji: "💰",
                    title: "Pristupačne cijene",
                    desc: "Direktna prodaja s rasadnika znači bolje cijene za vas.",
                  },
                  {
                    emoji: "🤝",
                    title: "Stručni savjet",
                    desc: "Naš tim s radošću odgovara na sva pitanja o uzgoju i njezi.",
                  },
                  {
                    emoji: "🌈",
                    title: "Bogat izbor",
                    desc: "Stotine vrsta i sorti cvijeća svake sezone — od pelargonijuma do krizantema.",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4 items-start">
                    <span className="text-3xl flex-shrink-0">{item.emoji}</span>
                    <div>
                      <h3 className="font-semibold text-gray-900 text-lg">{item.title}</h3>
                      <p className="text-gray-500 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                href="/o-nama"
                className="mt-8 inline-flex items-center gap-2 text-green-700 font-semibold hover:text-green-900 transition-colors"
              >
                Saznajte više o nama <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="py-20 bg-[#fffdf8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-rose-500 font-semibold text-sm uppercase tracking-widest">Recenzije</span>
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl font-bold text-gray-900 mt-2">
              Što kažu naši kupci?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <div
                key={review.name}
                className="bg-white rounded-2xl p-6 shadow-sm border border-rose-50 hover:shadow-md transition-shadow"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed italic mb-4">
                  &ldquo;{review.text}&rdquo;
                </p>
                <p className="font-semibold text-gray-900 text-sm">— {review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="bg-gradient-to-r from-rose-500 to-pink-600 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-white mb-4">
            Posjetite nas ovog tjedna!
          </h2>
          <p className="text-rose-100 text-lg mb-8">
            Pronađite savršeno cvijeće za vaš balkon ili vrt. Čekamo vas na Racka ulici 6 u Žitnjaku.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+385922041432"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white text-rose-600 font-semibold text-lg hover:bg-rose-50 transition-colors shadow-lg"
            >
              <Phone className="w-5 h-5" />
              Nazovite nas
            </a>
            <Link
              href="/kontakt"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-semibold text-lg transition-colors border-2 border-white/30"
            >
              <MapPin className="w-5 h-5" />
              Kako do nas
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
