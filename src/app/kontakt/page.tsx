"use client";

import { useState } from "react";
import { MapPin, Phone, Clock, Send, CheckCircle } from "lucide-react";
import type { FormEvent } from "react";


const workingHours = [
  { day: "Ponedjeljak", hours: "8:00 – 18:00" },
  { day: "Utorak", hours: "8:00 – 18:00" },
  { day: "Srijeda", hours: "8:00 – 18:00" },
  { day: "Četvrtak", hours: "8:00 – 18:00" },
  { day: "Petak", hours: "8:00 – 18:00" },
  { day: "Subota", hours: "8:00 – 15:00" },
  { day: "Nedjelja", hours: "Zatvoreno" },
];

export default function KontaktPage() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1200);
  }

  return (
    <>
      {/* HERO */}
      <section className="relative py-24 bg-gradient-to-br from-teal-700 to-green-800 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1600&q=80')] bg-cover bg-center" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 text-white text-sm font-semibold mb-6">
            📞 Javite nam se
          </span>
          <h1 className="font-[family-name:var(--font-playfair)] text-5xl sm:text-6xl font-bold text-white mb-6">
            Kontakt
          </h1>
          <p className="text-teal-100 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto">
            Imate pitanje o našoj ponudi ili želite znati više? Nazovite nas ili
            nas posjetite — uvijek smo tu za vas.
          </p>
        </div>
      </section>

      {/* CONTACT GRID */}
      <section className="py-20 bg-[#fffdf8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Info */}
            <div className="space-y-8">
              {/* Address */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex gap-5 items-start">
                <div className="w-12 h-12 rounded-xl bg-rose-100 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-rose-500" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-1">Adresa</h3>
                  <p className="text-gray-600">Racka ulica 6, 10250 Zagreb</p>
                  <a
                    href="https://maps.google.com/?q=Racka+ulica+6,+Zagreb"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-rose-500 hover:text-rose-600 text-sm font-medium mt-1 inline-block"
                  >
                    Otvori u Google Mapsu →
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex gap-5 items-start">
                <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-1">Telefon</h3>
                  <a
                    href="tel:+385922041432"
                    className="text-2xl font-bold text-gray-900 hover:text-green-600 transition-colors"
                  >
                    092 204 1432
                  </a>
                  <p className="text-gray-500 text-sm mt-1">
                    Dostupni za pozive i WhatsApp
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex gap-5 items-start mb-5">
                  <div className="w-12 h-12 rounded-xl bg-yellow-100 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-yellow-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">Radno vrijeme</h3>
                  </div>
                </div>
                <div className="space-y-2">
                  {workingHours.map(({ day, hours }) => (
                    <div
                      key={day}
                      className={`flex justify-between text-sm py-1.5 border-b border-gray-50 last:border-0 ${
                        hours === "Zatvoreno" ? "text-gray-400" : "text-gray-700"
                      }`}
                    >
                      <span className="font-medium">{day}</span>
                      <span
                        className={
                          hours === "Zatvoreno"
                            ? "text-red-400"
                            : "text-green-600 font-semibold"
                        }
                      >
                        {hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Facebook */}
              <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Facebook</h3>
                    <a
                      href="https://www.facebook.com/cvijecezagreb"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                    >
                      facebook.com/cvijecezagreb →
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              <h2 className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-gray-900 mb-2">
                Pošaljite poruku
              </h2>
              <p className="text-gray-500 text-sm mb-8">
                Odgovorit ćemo u što kraćem roku.
              </p>

              {sent ? (
                <div className="flex flex-col items-center justify-center py-16 text-center gap-4">
                  <CheckCircle className="w-16 h-16 text-green-500" />
                  <h3 className="text-2xl font-bold text-gray-900">Hvala!</h3>
                  <p className="text-gray-500">
                    Vaša poruka je poslana. Javit ćemo se uskoro!
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-2 text-rose-500 hover:text-rose-600 text-sm font-medium"
                  >
                    Pošalji novu poruku
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700 mb-1.5"
                    >
                      Ime i prezime
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="Ana Horvat"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-rose-400 focus:ring-2 focus:ring-rose-100 outline-none transition text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-gray-700 mb-1.5"
                    >
                      Telefon
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="09x xxx xxxx"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-rose-400 focus:ring-2 focus:ring-rose-100 outline-none transition text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700 mb-1.5"
                    >
                      E-mail
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="ana@primjer.hr"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-rose-400 focus:ring-2 focus:ring-rose-100 outline-none transition text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-700 mb-1.5"
                    >
                      Poruka
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      placeholder="Vaša pitanja o ponudi..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-rose-400 focus:ring-2 focus:ring-rose-100 outline-none transition text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-rose-500 hover:bg-rose-600 disabled:bg-rose-300 text-white font-semibold transition-all duration-200 hover:scale-[1.02] shadow-md"
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                        Šaljem...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Pošalji poruku
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* MAP */}
      <section className="pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl overflow-hidden shadow-lg h-96">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2781.8060123456789!2d16.058!3d45.794!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4765d6f5b5b5b5b5%3A0x0!2sRacka+ul.+6%2C+10250+Zagreb!5e0!3m2!1shr!2shr!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="OPG Pavlović lokacija"
            />
          </div>
        </div>
      </section>
    </>
  );
}
