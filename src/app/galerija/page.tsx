import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Galerija — OPG Pavlović Cvijeće Zagreb",
  description:
    "Fotografije s našeg rasadnika — plastenici puni cvijeća, pelargonijumi, primule, krizanteme, kadife i još mnogo toga.",
};

const photos = [
  {
    src: "/photos/SlikaPlastenika2.jpg",
    alt: "Plastenik pun pelargonijuma i begonijuma",
    label: "Plastenik 2 — pelargonijumi",
    span: "col-span-2 row-span-2",
  },
  {
    src: "/photos/475327625_3587344108229823_5711662549507329134_n.jpg",
    alt: "Šarene primule sve boje",
    label: "Primule — šareni mix",
    span: "col-span-2",
  },
  {
    src: "/photos/492045015_1192370059012984_3453120088979653167_n.jpg",
    alt: "Pelargonijumi u plasteniku",
    label: "Pelargonijumi",
    span: "",
  },
  {
    src: "/photos/492097324_1192369445679712_8088075998370603560_n.jpg",
    alt: "Impatiens u plasteniku s kupcima",
    label: "Impatiens (Nona Marta)",
    span: "",
  },
  {
    src: "/photos/slikaPlastenika.jpg",
    alt: "Pogled unutar plastenika",
    label: "Plastenik 1 — iznutra",
    span: "col-span-2 row-span-2",
  },
  {
    src: "/photos/SlikaPlastenika3.jpg",
    alt: "Plastenik pun žutih i bijelih krizantema",
    label: "Plastenik 3 — krizanteme",
    span: "col-span-2",
  },
  {
    src: "/photos/176354248_2634554526842124_8973170756129181613_n.jpg",
    alt: "Crveni i bijeli begonijumi",
    label: "Begonijumi",
    span: "",
  },
  {
    src: "/photos/480921369_1147969783453012_4387526702052912468_n.jpg",
    alt: "Ljubičasta petunija sa zvijezdama",
    label: "Petunijumi zvjezdasti",
    span: "",
  },
  {
    src: "/photos/492674186_1192369122346411_7113400837400605140_n.jpg",
    alt: "Narančaste kadife u plasteniku",
    label: "Kadife — plastenik",
    span: "col-span-2",
  },
  {
    src: "/photos/476611519_1137241541192503_3691367535733969591_n.jpg",
    alt: "Kadife žuto-narančaste",
    label: "Kadife (Tagetes)",
    span: "",
  },
  {
    src: "/photos/475924006_3589388094692091_6220013583092102137_n.jpg",
    alt: "Begonijumi ružičasti u rasadniku",
    label: "Begonijumi ružičasti",
    span: "",
  },
  {
    src: "/photos/486380149_1169373044646019_5671998958803926105_n.jpg",
    alt: "Šarene primule u gredici",
    label: "Primule — mix",
    span: "col-span-2",
  },
  {
    src: "/photos/480853401_1147969823453008_5229494985663435487_n.jpg",
    alt: "Dalija ružičasta",
    label: "Dalija",
    span: "",
  },
  {
    src: "/photos/86971023_2311018532529060_4048048067079831552_n.jpg",
    alt: "Ranunkulusi narančasti i bijeli",
    label: "Ranunkulusi",
    span: "",
  },
  {
    src: "/photos/481202051_1145346190382038_2255244423330430427_n.jpg",
    alt: "Bijele krizanteme u plasteniku",
    label: "Bijele krizanteme",
    span: "col-span-2",
  },
  {
    src: "/photos/480976852_1149160536667270_920646253131561418_n.jpg",
    alt: "Bijele krizanteme makro",
    label: "Krizanteme — makro",
    span: "",
  },
  {
    src: "/photos/480725429_1146801296903194_2177827842126033771_n.jpg",
    alt: "Šarene primule closeup",
    label: "Primule — closeup",
    span: "",
  },
  {
    src: "/photos/481315760_1152722672977723_3780520589937765079_n.jpg",
    alt: "Primula crveno-bijela s žutim središtem",
    label: "Primula — detalj",
    span: "",
  },
  {
    src: "/photos/490280193_1183241776592479_1910498857214684521_n.jpg",
    alt: "Crveni pelargonijumi vani",
    label: "Pelargonijumi — vanjski",
    span: "",
  },
  {
    src: "/photos/495882382_3677855822511984_4271638402631788812_n.jpg",
    alt: "Bordo primula s bijelim",
    label: "Primula bordo",
    span: "",
  },
  {
    src: "/photos/496045572_3677855682511998_5905113163095125535_n.jpg",
    alt: "Tamno-plava primula",
    label: "Primula plava",
    span: "",
  },
];

export default function GalerijaPage() {
  return (
    <>
      {/* HERO — najimpresivnija slika */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/photos/492045015_1192370059012984_3453120088979653167_n.jpg"
            alt="Pelargonijumi u plasteniku"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-purple-900/75 via-purple-800/55 to-purple-900/75" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 text-white text-sm font-semibold mb-6">
            📸 Naše fotografije
          </span>
          <h1 className="font-[family-name:var(--font-playfair)] text-5xl sm:text-6xl font-bold text-white mb-6">
            Galerija
          </h1>
          <p className="text-purple-100 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto">
            Pogledajte ljepotu naših plastenika i bogatstvo šarenog cvijeća
            koje uzgajamo s ljubavlju — sve su ovo naše vlastite fotografije.
          </p>
        </div>
      </section>

      {/* GALLERY GRID */}
      <section className="py-16 bg-[#fffdf8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[180px]">
            {photos.map((photo) => (
              <div
                key={photo.alt}
                className={`relative overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[1.02] group ${photo.span}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/70 to-transparent">
                  <p className="text-white text-sm font-semibold">{photo.label}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-gray-400 text-sm mt-10">
            Sve fotografije snimljene su u našim plastenicima na Racka ulici 6 u Žitnjaku.
          </p>
        </div>
      </section>

      {/* INVITE */}
      <section className="py-16 bg-gradient-to-br from-yellow-50 to-orange-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-gray-900 mb-4">
            Dođite vidjeti uživo! 🌺
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            Nikakva fotografija ne može zamijeniti miris svježeg cvijeća
            i šarenilo naših plastenika. Čekamo vas!
          </p>
          <div className="inline-flex items-center gap-3 bg-white rounded-2xl shadow-md px-8 py-5">
            <div className="text-4xl">📍</div>
            <div className="text-left">
              <p className="font-bold text-gray-900 text-lg">Racka ulica 6, Žitnjak, Zagreb</p>
              <p className="text-gray-500 text-sm">Pon–Pet 8–18 · Sub 8–15</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
