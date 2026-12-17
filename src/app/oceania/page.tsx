"use client";

// Oceania landing page — six-week curriculum
// Oceania homepage — grouped learning activities
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import "./learning-trail.css";
import "./oceania-homepage.css";
import OceaniaInteractiveMap from "@/components/regions/oceania/OceaniaInteractiveMap";

type Action = { label: string; href: string };
type Week = {
  week: number; id: string; title: string; description: string;
  image: string; alt: string; secondImage?: string; secondAlt?: string;
  colour: string; ink: string; span: string; imageClass: string; position: string;
  actions: Action[];
};
type Expedition = {
  title: string; text: string; image: string; alt: string;
  href: string; action: string; span: string;
};
type Landscape = { name: string; image: string; alt: string; span: string };
type HomepageData = {
  weeks: Week[]; expeditions: Expedition[]; landscapes: Landscape[];
  games: Action[]; geography: Action[]; community: Action[];
};

const content: HomepageData = {
  "weeks": [
    {
      "week": 1,
      "id": "research",
      "title": "Research",
      "description": "Choose a country or island. Explore its people, landscapes, food and traditions, and create your own fact file.",
      "image": "/images/continents/oceania/countries/papua-new-guinea/papua-new-guinea-highlands-landscape.jpg",
      "alt": "The green highlands of Papua New Guinea",
      "colour": "bg-[#d3e6d8]",
      "ink": "text-[#153d35]",
      "span": "lg:col-span-7",
      "imageClass": "h-56 sm:h-72",
      "position": "object-center",
      "actions": [
        {
          "label": "Choose a country",
          "href": "#geography"
        }
      ]
    },
    {
      "week": 2,
      "id": "flags",
      "title": "Flags",
      "description": "Investigate what flags mean, share your findings in the museum and take on the flag challenges.",
      "image": "/images/continents/oceania/map/map-oceania-1.jpeg",
      "alt": "Map of Oceania",
      "colour": "bg-[#efc575]",
      "ink": "text-[#263d31]",
      "span": "lg:col-span-5",
      "imageClass": "h-56 sm:h-72",
      "position": "object-center",
      "actions": [
        {
          "label": "Enter the Flag Museum",
          "href": "/oceania/flag-museum"
        },
        {
          "label": "Match the flags",
          "href": "/oceania/flag-museum/match-the-flag"
        }
      ]
    },
    {
      "week": 3,
      "id": "geography-week",
      "title": "Geography",
      "description": "Find the region on a map, compare its size and discover extraordinary reefs, volcanoes and landscapes.",
      "image": "/images/continents/oceania/countries/australia/places/great-barrier-reef.jpg",
      "alt": "The Great Barrier Reef",
      "colour": "bg-[#b9e5e3]",
      "ink": "text-[#143f45]",
      "span": "lg:col-span-5",
      "imageClass": "h-56 sm:h-64",
      "position": "object-center",
      "actions": [
        {
          "label": "Geography Explorer",
          "href": "/oceania/map-comparison"
        },
        {
          "label": "Interactive map",
          "href": "#geography"
        },
        {
          "label": "Dangerous Oceania",
          "href": "/oceania/deep-dives/dangerous-oceania"
        }
      ]
    },
    {
      "week": 4,
      "id": "art-week",
      "title": "Art & Clay Club",
      "description": "Explore Aboriginal Australian and Pacific art, materials and techniques. Create your own artwork inspired by what you have learned.",
      "image": "/images/continents/oceania/countries/australia/cultural-spotlight/western-desert-art.jpg",
      "alt": "Example of Western Desert art",
      "colour": "bg-[#e6b299]",
      "ink": "text-[#432d24]",
      "span": "lg:col-span-7",
      "imageClass": "h-56 sm:h-64",
      "position": "object-center",
      "actions": [
        {
          "label": "Explore the Culture Gallery",
          "href": "/oceania/culture-gallery"
        }
      ]
    },
    {
      "week": 5,
      "id": "history-week",
      "title": "History",
      "description": "Follow the History Expedition, from Pacific voyaging to encounters and change. Earn your expedition certificate.",
      "image": "/images/history/oceania/living-history/voyaging-canoe.jpeg",
      "alt": "Pacific voyaging canoe",
      "colour": "bg-[#f0d9ab]",
      "ink": "text-[#263d31]",
      "span": "lg:col-span-7",
      "imageClass": "h-56 sm:h-72",
      "position": "object-center",
      "actions": [
        {
          "label": "Begin the History Expedition",
          "href": "/oceania/history"
        },
        {
          "label": "First Peoples exhibition",
          "href": "/oceania/deep-dives/first-peoples"
        }
      ]
    },
    {
      "week": 6,
      "id": "cooking-week",
      "title": "Cooking & R.E.",
      "description": "Get cooking with recipes and ingredients from across Oceania, and explore religions, beliefs and worldviews in the R.E. collection.",
      "image": "/images/culture-kitchen/oceania/recipes/chicken-parma.jpg",
      "alt": "Australian chicken parma",
      "secondImage": "/images/continents/oceania/countries/new-zealand/fact-file/maori-marae-meeting-house.jpg",
      "secondAlt": "Māori marae meeting house",
      "colour": "bg-[#d8e6ce]",
      "ink": "text-[#173d32]",
      "span": "lg:col-span-5",
      "imageClass": "h-56 sm:h-72",
      "position": "object-center",
      "actions": [
        {
          "label": "Visit Culture Kitchen",
          "href": "/oceania/culture-kitchen"
        },
        {
          "label": "Explore R.E.",
          "href": "/oceania/re"
        }
      ]
    }
  ],
  "expeditions": [
    {
      "title": "Dangerous Oceania",
      "text": "Explore six habitats by day and night and build your wildlife photograph collection.",
      "image": "/images/continents/oceania/deep-dives/wildlife/animals/great-white-shark.jpg",
      "alt": "Great white shark",
      "href": "/oceania/deep-dives/dangerous-oceania",
      "action": "Start the wildlife expedition",
      "span": "lg:col-span-7"
    },
    {
      "title": "Living Cultures",
      "text": "Choose Aboriginal Australia or Māori Aotearoa — two distinct cultural stories.",
      "image": "/images/continents/oceania/countries/australia/uluru-red-centre-landscape.jpg",
      "alt": "Australian Red Centre landscape",
      "href": "/oceania/deep-dives/living-cultures",
      "action": "Choose your cultural journey",
      "span": "lg:col-span-5"
    },
    {
      "title": "First Peoples",
      "text": "Explore early settlement, colonisation, resistance and continuing Aboriginal and Torres Strait Islander cultures.",
      "image": "/images/continents/oceania/deep-dives/first-peoples/sydney-cove-1788.jpg",
      "alt": "Historical illustration of Sydney Cove",
      "href": "/oceania/deep-dives/first-peoples",
      "action": "Explore the exhibition",
      "span": "lg:col-span-12"
    }
  ],
  "landscapes": [
    {
      "name": "Aotearoa New Zealand",
      "image": "/images/continents/oceania/countries/new-zealand/milford-sound-landscape.jpg",
      "alt": "Milford Sound mountains and water",
      "span": "lg:col-span-5"
    },
    {
      "name": "Papua New Guinea",
      "image": "/images/continents/oceania/countries/papua-new-guinea/places/tufi-fjords.jpg",
      "alt": "Tufi fjords",
      "span": "lg:col-span-3"
    },
    {
      "name": "Tonga",
      "image": "/images/continents/oceania/countries/tonga/tonga-vavau-islands-landscape.jpg",
      "alt": "Islands of Vava'u",
      "span": "lg:col-span-4"
    }
  ],
  "games": [],
  "geography": [
    {
      "label": "Geography Explorer",
      "href": "/oceania/map-comparison"
    }
  ],
  "community": [
    {
      "label": "Culture Gallery",
      "href": "/oceania/culture-gallery"
    },
    {
      "label": "Culture Kitchen",
      "href": "/oceania/culture-kitchen"
    }
  ]
};

const countryLinks = [
  {
    "name": "Australia",
    "href": "/oceania/australia"
  },
  {
    "name": "Fiji",
    "href": "/oceania/fiji"
  },
  {
    "name": "Kiribati",
    "href": "/oceania/kiribati"
  },
  {
    "name": "Marshall Islands",
    "href": "/oceania/marshall-islands"
  },
  {
    "name": "Micronesia",
    "href": "/oceania/micronesia"
  },
  {
    "name": "Nauru",
    "href": "/oceania/nauru"
  },
  {
    "name": "New Zealand",
    "href": "/oceania/new-zealand"
  },
  {
    "name": "Palau",
    "href": "/oceania/palau"
  },
  {
    "name": "Papua New Guinea",
    "href": "/oceania/papua-new-guinea"
  },
  {
    "name": "Samoa",
    "href": "/oceania/samoa"
  },
  {
    "name": "Solomon Islands",
    "href": "/oceania/solomon-islands"
  },
  {
    "name": "Tonga",
    "href": "/oceania/tonga"
  },
  {
    "name": "Tuvalu",
    "href": "/oceania/tuvalu"
  },
  {
    "name": "Vanuatu",
    "href": "/oceania/vanuatu"
  }
];

const heroImage = "/images/continents/oceania/countries/fiji/places/yasawa-islands.jpg";

function ActionLink({ action, light = false }: { action: Action; light?: boolean }) {
  return (
    <Link href={action.href}
      className={"group inline-flex min-h-11 items-center justify-between gap-3 rounded-full px-5 py-3 text-sm font-extrabold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 " + (light
        ? "bg-[#f7e9cb] text-[#153c37] hover:bg-white focus-visible:outline-white"
        : "bg-[#17443e] text-white hover:bg-[#0a302d] focus-visible:outline-[#17443e]")}>
      {action.label}<span aria-hidden="true" className="text-lg leading-none">↗</span>
    </Link>
  );
}

function WeekCard({ item }: { item: Week }) {
  const aliases: Record<string, string> = { "flags": "digital", "geography-week": "science", "art-week": "art", "history-week": "history", "cooking-week": "cooking" };
  return (
    <article id={item.id} className={"relative flex min-w-0 scroll-mt-8 flex-col rounded-[2rem_1.5rem_2rem_1.5rem] border border-black/10 p-5 shadow-sm sm:p-6 " + item.colour + " " + item.ink}>
      {aliases[item.id] && <span id={aliases[item.id]} className="absolute top-0" aria-hidden="true" />}
      {item.id === "art-week" && <span id="culture" className="absolute top-0" aria-hidden="true" />}
      <div className="flex items-center gap-4">
        <img src={item.image} alt={item.alt} loading="lazy" className="h-20 w-24 shrink-0 rounded-[1.25rem_1rem_1.25rem_1rem] object-cover sm:h-24 sm:w-28"/>
        <div className="min-w-0">
          <p className="text-xs font-extrabold uppercase tracking-wider">Week {item.week}</p>
          <h3 className="mt-1 text-2xl font-black leading-tight tracking-tight sm:text-3xl">{item.title}</h3>
        </div>
      </div>
      <p className="mt-4 flex-1 text-sm leading-relaxed sm:text-base">{item.description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {item.actions.map(action => <ActionLink action={action} key={action.href} />)}
      </div>
    </article>
  );
}

// Oceania trail — curved connections
function LearningTrail({ weeks }: { weeks: Week[] }) {
  const trailRef = useRef<HTMLDivElement>(null);
  const [path, setPath] = useState("");

  useEffect(() => {
    const container = trailRef.current;
    if (!container) return;

    const measure = () => {
      const origin = container.getBoundingClientRect();
      const markers = Array.from(
        container.querySelectorAll<HTMLElement>(".oceania-trail-marker")
      );
      const points = markers.map(marker => {
        const rect = marker.getBoundingClientRect();
        return {
          x: rect.left - origin.left + rect.width / 2,
          y: rect.top - origin.top + rect.height / 2,
        };
      });

      if (points.length < 2 || origin.width === 0) {
        setPath("");
        return;
      }

      let d = `M ${points[0].x} ${points[0].y}`;
      for (let i = 1; i < points.length; i++) {
        const from = points[i - 1];
        const to = points[i];
        const dy = to.y - from.y;
        const dx = to.x - from.x;
        const bend = Math.abs(dx) < 2
          ? (i % 2 === 0 ? -6 : 6)
          : Math.sign(dx) * Math.min(12, Math.abs(dx) / 3);

        d += ` C ${from.x + bend} ${from.y + dy * 0.43}, ${to.x - bend} ${to.y - dy * 0.43}, ${to.x} ${to.y}`;
      }
      setPath(d);
    };

    measure();
    const observer = typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(measure)
      : null;
    observer?.observe(container);
    container.querySelectorAll(".oceania-trail-stop").forEach(
      stop => observer?.observe(stop)
    );
    window.addEventListener("resize", measure);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [weeks]);

  return (
    <div className="oceania-trail-wrap" ref={trailRef} data-curved={Boolean(path)}>
      <svg
        className="oceania-trail-curve"
        aria-hidden="true"
        focusable="false"
        width="100%"
        height="100%"
      >
        <path
          d={path}
          fill="none"
          stroke="#b67748"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="0.1 11"
        />
      </svg>
      <ol className="oceania-trail" role="list" aria-label="Six-week Oceania learning pathway">
        {weeks.map(week => (
          <li className="oceania-trail-stop" key={week.week}>
            <span className="oceania-trail-marker" aria-hidden="true"/>
            <WeekCard item={week}/>
          </li>
        ))}
      </ol>
    </div>
  );
}

function ExpeditionCard({ item }: { item: Expedition }) {
  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-[2rem_1.5rem_2rem_1.5rem] border border-white/15 bg-[#204c46]">
      <div className="aspect-[4/3] w-full overflow-hidden bg-[#153d35]">
        <img
          src={item.image}
          alt={item.alt}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-2xl font-black text-white">
          {item.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#f5f7ee] sm:text-base">
          {item.text}
        </p>
        <div className="mt-4">
          <ActionLink light action={{ label: item.action, href: item.href }}/>
        </div>
      </div>
    </article>
  );
}

export default function OceaniaPage() {
  return (
    <main className="oceania-landing overflow-hidden bg-[#f7f1df] text-[#173d36]">
      {/* Existing hero photograph, with a direct curriculum navigation. */}
      <header className="relative isolate min-h-[46vh] overflow-hidden rounded-b-[3rem] bg-[#0a3a40] text-white sm:rounded-b-[5rem]">
        <img src={heroImage} alt="Turquoise ocean surrounding Fiji's Yasawa Islands" fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover"/>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#082b30]/95 via-[#082b30]/70 to-[#082b30]/10"/>
        <div className="mx-auto flex min-h-[46vh] max-w-7xl flex-col px-5 sm:px-8">
          <nav aria-label="Oceania navigation" className="flex flex-wrap items-center justify-between gap-3 py-4">
            <Link href="/" className="rounded-full border border-white/60 bg-[#163d38]/65 px-5 py-2.5 text-sm font-extrabold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">← Fable Culture</Link>
            <div className="flex flex-wrap gap-2">
              {content.weeks.map(week => <a key={week.id} href={"#" + week.id} className="rounded-full bg-[#103b3c]/80 px-4 py-2 text-sm font-bold text-white transition hover:bg-[#f3d39b] hover:text-[#173d36] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">{week.week}. {week.title}</a>)}
            </div>
          </nav>

          <div className="flex flex-1 flex-col justify-center pb-10 pt-4 sm:pb-12 sm:pt-4">
            <h1 className="max-w-full text-[clamp(3rem,9vw,7rem)] font-black uppercase leading-[.86] tracking-[-.075em]">Oceania</h1>
            <p className="mt-4 max-w-2xl text-lg font-medium leading-relaxed text-white sm:text-xl">Explore the islands, landscapes, peoples and living cultures of Oceania.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <ActionLink light action={{ label: "Start your six-week journey", href: "#explore" }}/>
              <a href="#deep-dives" className="inline-flex min-h-11 items-center rounded-full border-2 border-white/75 bg-[#123d3c]/65 px-6 py-3 text-sm font-black text-white hover:bg-white hover:text-[#173d36] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">Explore the deep dives ↓</a>
            </div>
          </div>
        </div>
      </header>

      <section id="explore" className="mx-auto max-w-7xl scroll-mt-8 px-5 pb-10 pt-9 sm:px-8 sm:pt-12">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-5">
          <h2 className="max-w-3xl text-3xl font-black leading-tight tracking-tight sm:text-4xl">Your six-week <span className="text-[#a64f35]">journey.</span></h2>
          <p className="max-w-md text-base leading-relaxed sm:text-lg">Pick your week to find the activities, resources and challenges for your lesson.</p>
        </div>

        <LearningTrail weeks={content.weeks}/>
      </section>

      <section id="geography" className="scroll-mt-4 rounded-t-[3rem] bg-[#d8ede9] px-5 pb-10 pt-9 sm:rounded-t-[3rem] sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl">Find your destination.</h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed sm:text-lg">Select a country or island on the interactive map to begin your research.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              {content.geography.map(action => <ActionLink key={action.href} action={action}/>)}
            </div>
          </div>
          <div className="mx-auto mt-5 w-full max-w-3xl rounded-[2.2rem_3.5rem_2.5rem_3rem] border-2 border-[#17443e]/20 bg-[#f7f1df] p-2 shadow-lg sm:p-6">
            <OceaniaInteractiveMap />
          </div>

          {/* Compact country directory — 14 nations */}
          <div className="mt-5 rounded-[1.75rem_2.25rem_1.75rem_2rem] border border-[#17443e]/15 bg-[#f7f1df] p-4 sm:p-6">
            <h3 className="text-2xl font-black tracking-tight">Explore the countries</h3>
            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
              {countryLinks.map(country => (
                <Link key={country.href} href={country.href}
                  className="flex min-h-12 items-center justify-between gap-2 rounded-2xl border border-[#17443e]/20 bg-white px-3 py-3 text-sm font-extrabold text-[#17443e] transition-colors hover:border-[#17443e] hover:bg-[#d8ede9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17443e]">
                  <span>{country.name}</span><span aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="deep-dives" className="relative scroll-mt-4 bg-[#123d3b] px-5 py-10 text-white sm:px-8 sm:py-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-5">
            <h2 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl">Go a little <span className="text-[#f1c581]">deeper.</span></h2>
            <p className="max-w-md text-base leading-relaxed text-[#e6eee4] sm:text-lg">Explore the stories, cultures and wildlife of Oceania at your own pace.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {content.expeditions.map(item => <ExpeditionCard key={item.href} item={item}/>)}
          </div>
        </div>
      </section>


      <footer className="bg-[#173d36] px-5 py-6 text-[#f7f1df] sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5">
          <span className="text-3xl font-black uppercase">Oceania</span>
          <div className="flex flex-wrap gap-6 font-bold">
            {content.community
              .filter(action =>
                action.href !== "/oceania/culture-gallery" &&
                action.href !== "/oceania/culture-kitchen"
              )
              .map(action => (
                <Link key={action.href} href={action.href} className="underline decoration-white/50 underline-offset-4">
                  {action.label}
                </Link>
              ))}
            <a href="#explore" className="underline decoration-white/50 underline-offset-4">Back to the pathway ↑</a>
            <Link href="/" className="underline decoration-white/50 underline-offset-4">← Fable Culture</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
