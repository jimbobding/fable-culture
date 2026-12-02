"use client";

import Link from "next/link";
import Image from "next/image";

/* =========================================================
   REGIONS
========================================================= */

const continents = [
  {
    name: "Africa",
    href: "/africa",
    description: "Explore the vibrant cultures and diverse regions of Africa.",
    color: "from-orange-400 to-yellow-400",
  },
  {
    name: "Europe",
    href: "/europe",
    description: "Discover Europe’s rich history, art, and modern traditions.",
    color: "from-blue-400 to-purple-400",
  },
  {
    name: "United Kingdom",
    href: "/british-values/",
    description: "Discover the countries and values that make up the UK.",
    color: "from-red-500 to-blue-700",
  },
  {
    name: "Middle East",
    href: "/middle-east",
    description:
      "Explore the Levant, Arabia, and Persia & Mesopotamia through maps, timelines, and facts.",
    color: "from-amber-400 to-orange-500",
  },
  {
    name: "South Asia",
    href: "/south-asia",
    description: "Explore countries, cultures, and history across South Asia.",
    color: "from-rose-400 to-orange-400",
  },
  {
    name: "Caribbean",
    href: "/caribbean",
    description:
      "Discover vibrant islands, Carnival traditions, influential people, music, history, and cultures from across the Caribbean.",
    color: "from-cyan-400 via-sky-400 to-emerald-400",
  },
  {
    name: "East Asia",
    href: "/east-asia",
    description:
      "Explore China, Japan, Korea, Mongolia and Taiwan through culture, history, food, art, activities and deep dives.",
    color: "from-red-500 via-amber-400 to-emerald-500",
  },
  {
    name: "South America",
    href: "/south-america",
    description:
      "Explore 12 countries through incredible landscapes, cultures, history, food, music and traditions.",
    color: "from-emerald-500 via-yellow-400 to-orange-500",
  },
];

/* =========================================================
   DECEMBER 2026
========================================================= */

const decemberEvents = [
  {
    start: "2026-12-04",
    end: "2026-12-04",
    title: "🍪 National Cookie Day",
    color: "bg-amber-100 border-amber-300",
    text: "December 4th marks National Cookie Day! Why not bring some cookies to school or organise a baking session with your teachers? It’s a great excuse to enjoy something delicious, practise your baking skills and share your creations with others.",
  },
  {
    start: "2026-12-04",
    end: "2026-12-12",
    title: "🕎 Hanukkah",
    color: "bg-blue-100 border-blue-300",
    text: "Hanukkah, also known as the Festival of Lights, is an eight-day Jewish celebration. It remembers the rededication of the Temple in Jerusalem more than 2,000 years ago. According to Jewish tradition, a small amount of oil that should have lasted just one day miraculously burned for eight days. Jewish families celebrate by lighting candles, sharing food, playing games and spending time together.",
  },
  {
    start: "2026-12-10",
    end: "2026-12-10",
    title: "🌍 International Human Rights Day",
    color: "bg-emerald-100 border-emerald-300",
    text: "Human Rights Day celebrates the Universal Declaration of Human Rights, adopted by the United Nations on 10 December 1948. The declaration sets out the basic rights and freedoms that belong to every human being, including the right to live safely, receive an education and be treated equally. It encourages us to think about fairness, respect and how we can protect the rights of others.",
  },
  {
    start: "2026-12-14",
    end: "2026-12-14",
    title: "🐒 World Monkey Day",
    color: "bg-lime-100 border-lime-300",
    text: "World Monkey Day celebrates monkeys and other primates, including apes, lemurs and tarsiers. It is an opportunity to learn about these remarkable animals and the challenges they face, such as habitat loss, climate change and the illegal wildlife trade. How can we help protect our primate friends? Do you have a favourite primate?",
  },
  {
    start: "2026-12-26",
    end: "2027-01-01",
    title: "🕯️ Kwanzaa",
    color: "bg-red-100 border-red-300",
    text: "Kwanzaa is a seven-day cultural celebration that honours African heritage, family and community. Each day focuses on one of seven principles: Umoja (Unity), Kujichagulia (Self-Determination), Ujima (Collective Work and Responsibility), Ujamaa (Cooperative Economics), Nia (Purpose), Kuumba (Creativity) and Imani (Faith). These principles encourage people to work together, celebrate their heritage and strengthen their communities.",
  },
];

/* =========================================================
   PAGE
========================================================= */

export default function LandingPage() {
  const formatDateRange = (start: string, end: string) => {
    const startDate = new Date(`${start}T12:00:00`);
    const endDate = new Date(`${end}T12:00:00`);

    const sameDay = startDate.toDateString() === endDate.toDateString();

    const options: Intl.DateTimeFormatOptions = {
      weekday: "long",
      day: "numeric",
      month: "long",
    };

    if (sameDay) {
      return startDate.toLocaleDateString("en-GB", options);
    }

    return `${startDate.toLocaleDateString(
      "en-GB",
      options,
    )} – ${endDate.toLocaleDateString("en-GB", options)}`;
  };

  return (
    <main className="min-h-[90vh] bg-gradient-to-br from-pink-50 to-yellow-50 pb-8">
      {/* =====================================================
          HEADER
      ===================================================== */}

      <header className="px-6 py-16 text-center">
        <h1 className="mb-4 text-5xl font-extrabold text-pink-600 md:text-6xl">
          Fable-Culture
        </h1>

        <div className="mb-6 flex justify-center">
          <Image
            src="/images/FHLogo-Horizontal.svg"
            alt="Fable-Culture Logo"
            width={160}
            height={160}
            className="mx-auto drop-shadow-[0_5px_10px_rgba(0,0,0,.5)]"
          />
        </div>

        <p className="mx-auto mb-10 max-w-3xl text-lg text-gray-700 md:text-xl">
          Explore the cultures, traditions, and shared values of Africa, Europe,
          South Asia, East Asia, the Middle East, the Caribbean, and the UK.
          Learn about different regions, important ideas, and the stories that
          shape communities—helping us better understand the world we live in.
        </p>
      </header>

      {/* =====================================================
          REGION CARDS
      ===================================================== */}

      <section className="mx-auto mb-16 grid max-w-6xl grid-cols-1 place-items-center gap-8 px-6 sm:grid-cols-2 lg:grid-cols-3">
        {continents.map((continent) => (
          <Link
            key={continent.href}
            href={continent.href}
            className={`group relative flex h-48 w-72 flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white text-center shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-gradient-to-br hover:shadow-xl ${continent.color}`}
          >
            <h2 className="mb-2 text-3xl font-bold text-gray-800 transition group-hover:text-white">
              {continent.name}
            </h2>

            <p className="px-4 text-sm text-gray-700 opacity-0 transition-opacity duration-300 group-hover:text-gray-100 group-hover:opacity-100">
              {continent.description}
            </p>
          </Link>
        ))}
      </section>

      {/* =====================================================
          GALLERY + UPLOAD
      ===================================================== */}

      <section className="mb-20 px-6">
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
          <Link
            href="/gallery"
            className="flex h-48 flex-col items-center justify-center rounded-2xl border border-gray-200 bg-gradient-to-br from-purple-500 to-pink-500 text-center text-white shadow-md transition-all duration-300 hover:scale-105 hover:shadow-xl"
          >
            <span className="text-2xl font-bold">🎨 Gallery</span>

            <p className="mt-2 text-sm font-medium">
              See all cultures and traditions
            </p>
          </Link>

          <Link
            href="/upload"
            className="flex h-48 flex-col items-center justify-center rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-400 to-orange-500 text-center text-white shadow-md transition-all duration-300 hover:scale-105 hover:shadow-xl"
          >
            <span className="text-2xl font-bold">📤 Upload Your Work</span>

            <p className="mt-2 max-w-xs text-sm font-medium">
              Share student work to be reviewed and added to the gallery
            </p>
          </Link>
        </div>
      </section>

      {/* =====================================================
          THIS MONTH AT FABLE — DECEMBER 2026
      ===================================================== */}

      <section className="mx-auto mb-20 max-w-6xl px-6">
        <div className="mb-10 text-center">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-orange-500">
            December 2026
          </p>

          <h2 className="mt-2 text-3xl font-black text-green-700 drop-shadow-[0_5px_10px_rgba(0,0,0,0.18)] md:text-4xl">
            This Month at Fable
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-gray-600">
            Cultural celebrations, festivals and special days we&apos;re
            exploring together.
          </p>
        </div>

        {/* ===================================================
            SPECIAL DAYS
        =================================================== */}

        <div>
          <div className="mb-6 flex items-center gap-4">
            <div className="h-[3px] w-10 bg-orange-500" />

            <p className="text-xs font-black uppercase tracking-[0.25em] text-orange-600">
              Dates for the diary
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {decemberEvents.map((event) => (
              <article
                key={event.title}
                className={`flex h-full flex-col rounded-2xl border p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg ${event.color}`}
              >
                <p className="text-sm font-black text-pink-600">
                  {formatDateRange(event.start, event.end)}
                </p>

                <h3 className="mt-3 text-2xl font-black leading-tight text-gray-800">
                  {event.title}
                </h3>

                <p className="mt-4 flex-1 text-sm leading-7 text-gray-700">
                  {event.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
