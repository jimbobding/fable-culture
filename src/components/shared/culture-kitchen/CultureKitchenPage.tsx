"use client";

import { useState } from "react";
import Link from "next/link";
import CultureKitchen from "./CultureKitchen";
import CultureKitchenSubmissionForm from "./CultureKitchenSubmissionForm";
import CultureKitchenGallery from "./CultureKitchenGallery";
import type { CultureKitchenDish, CultureKitchenTheme, CultureKitchenIngredient } from "./types";

type Props = {
  region: string;
  regionName: string;
  backHref: string;

  dishes: CultureKitchenDish[];
  countries: string[];
  ingredients?: CultureKitchenIngredient[];

  theme: CultureKitchenTheme;

  title?: string;
  intro?: string;
};

export default function CultureKitchenPage({
  region,
  regionName,
  backHref,
  dishes,
  countries,
  ingredients = [],
  theme,
  title,
  intro,
}: Props) {
  const [showSubmissionForm, setShowSubmissionForm] = useState(false);

  return (
    <main
      className={`relative min-h-screen overflow-hidden ${region === "oceania" ? "pacific-kitchen" : ""}`}
      style={{
        backgroundColor: theme.background,
        color: theme.text,
      }}
    >
      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute left-0 top-0 h-72 w-72 rounded-full blur-3xl"
          style={{
            backgroundColor: `${theme.primary}12`,
          }}
        />

        <div
          className="absolute right-[-8rem] top-[28rem] h-96 w-96 rounded-full blur-3xl"
          style={{
            backgroundColor: `${theme.tertiary}15`,
          }}
        />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `
              linear-gradient(${theme.text} 1px, transparent 1px),
              linear-gradient(90deg, ${theme.text} 1px, transparent 1px)
            `,
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      {/* TOP BAR */}
      <div
        className="relative px-5 py-5 backdrop-blur sm:px-8 lg:px-12"
        style={{
          backgroundColor: `${theme.surfaceAlt}CC`,
        }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.18em] transition"
            style={{
              color: theme.primary,
            }}
          >
            ← {regionName}
          </Link>

          <p
            className="hidden text-xs font-black uppercase tracking-[0.35em] sm:block"
            style={{
              color: theme.mutedText,
            }}
          >
            Culture Kitchen
          </p>
        </div>
      </div>

      <section className="relative px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-20">
          {region === "oceania" && <div className="pacific-banner"><p className="kitchen-banner-eyebrow">Fable Culture Kitchen</p><span>Oceania</span><p className="kitchen-banner-subtitle">A world of flavour</p><p className="kitchen-banner-tagline">Discover · Cook · Create</p></div>}
          {/* MAIN KITCHEN */}
          <div
            className="rounded-[3rem_2rem_3.5rem_2.2rem] px-2 py-2 sm:px-3 sm:py-3"
            style={{
              backgroundColor: `${theme.surface}55`,
            }}
          >
            <CultureKitchen
              title={title ?? `${regionName} Culture Kitchen`}
              intro={
                intro ??
                `Explore dishes from across ${regionName}, discover the stories behind them and try something inspired by the region.`
              }
              dishes={dishes}
              theme={theme}
            />
          </div>

          {region === "oceania" && <section className="pacific-spotlight cooking-methods" aria-label="Traditional cooking methods">
            <h2>Traditional Cooking Methods</h2>
            <p className="mt-3">Discover how communities across Oceania cook and share food using heat from stones.</p>
            <div className="cooking-method-grid">
              {[
  {
    "slug": "hangi",
    "name": "Hāngī",
    "place": "Aotearoa New Zealand",
    "description": "A Māori method of cooking in an earth oven. Hot stones and trapped steam cook food slowly. Hāngī are still used to feed families and large gatherings.",
    "alt": "A hāngī pit in New Zealand",
    "sourceTitle": "Te Ara — Māori foods",
    "learnUrl": "https://teara.govt.nz/en/maori-foods-kai-maori",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:EDC_hangi_2010.jpg",
    "author": "Sarah Stewart",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
  },
  {
    "slug": "umu",
    "name": "Umu",
    "place": "Samoa",
    "description": "In Samoa, an umu uses hot volcanic stones above ground. Food such as taro, breadfruit and fish can be cooked with coconut cream and covered with leaves. It is a way for families to share a meal.",
    "alt": "Hot stones being removed from a Samoan umu",
    "sourceTitle": "Samoa Tourism — Umu",
    "learnUrl": "https://www.samoa.travel/experience/foodies/umu/",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Umu_in_Samoa_-_removing_rocks.jpeg",
    "author": "Polynesian Xplorer",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
  },
  {
    "slug": "lovo",
    "name": "Lovo",
    "place": "Fiji",
    "description": "A lovo uses a pit and heated stones to cook food beneath a covering of leaves and earth. Root vegetables and other foods are enjoyed together at family gatherings and special celebrations.",
    "alt": "Traditional Fijian lovo containing staple foods",
    "sourceTitle": "Tourism Fiji — All about lovo",
    "learnUrl": "https://www.fiji.travel/things-to-do/local-eats/all-about-lovo",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Lovo.jpg",
    "author": "Jaejay77",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  }
].map(method => <article key={method.slug}>
                <img src={`/images/culture-kitchen/oceania/methods/${method.slug}.jpg`} alt={method.alt} loading="lazy" onError={event => {event.currentTarget.hidden = true;}} />
                <div className="p-5">
                  <p className="font-bold">{method.place}</p>
                  <h3 className="text-3xl font-black mt-2">{method.name}</h3>
                  <p className="mt-3">{method.description}</p>
                  <a className="cooking-method-link" href={method.learnUrl} title={method.sourceTitle} target="_blank" rel="noopener noreferrer">Discover more <span aria-hidden="true">↗</span></a>
                  <p className="cooking-method-credit">
                    <a href={method.sourceUrl} target="_blank" rel="noopener noreferrer">Photo: {method.author}</a>
                    {" · "}
                    <a href={method.licenseUrl} target="_blank" rel="noopener noreferrer">{method.license}</a>
                    {" · Display cropped"}
                  </p>
                </div>
              </article>)}
            </div>
          </section>}
          {ingredients.length > 0 && <section className="space-y-6 kitchen-ingredients">
            <h2 className="text-4xl font-black">Check out this ingredient!</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ingredients.map(item => <details key={item.name} className="rounded-xl border p-5" style={{backgroundColor:theme.surface,borderColor:theme.border}}>
                <summary className="cursor-pointer text-xl font-black">
                  {item.image && <img src={item.image} alt={item.name} className="ingredient-photo" onError={event => { event.currentTarget.style.display = "none"; }} />}
                  <span>{item.name}</span>
                </summary>
                <p className="mt-2 font-bold" style={{color:theme.primary}}>{item.region}</p>
                <p className="mt-3">{item.description}</p>
              </details>)}
            </div>
          </section>}
          {/* SHARE YOUR CREATION */}
          <section className="mx-auto max-w-5xl kitchen-community-share">
            <button
              type="button"
              onClick={() => setShowSubmissionForm((current) => !current)}
              className="group relative w-full overflow-hidden rounded-[2.7rem_1.8rem_3rem_2rem] px-6 py-7 text-left transition-all duration-300 hover:-translate-y-1 sm:px-8"
              style={{
                backgroundColor: theme.surface,
                boxShadow: theme.featureShadow,
              }}
            >
              {/* SOFT ACCENT */}
              <div
                className="absolute left-8 right-8 top-0 h-1.5 rounded-full"
                style={{
                  background: `linear-gradient(to right, ${theme.primary}, ${theme.accent}, ${theme.tertiary})`,
                }}
              />

              <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-5">
                  <div
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-3xl kitchen-community-old-icon"
                    style={{
                      backgroundColor: theme.surfaceAlt,
                    }}
                  >
                    {region !== "oceania" && "🍽️"}
                  </div>

                  <div>
                    <p
                      className="text-xs font-black uppercase tracking-[0.3em]"
                      style={{
                        color: theme.primary,
                      }}
                    >
                      {region === "oceania" ? "Food is made to be shared" : "Made something?"}
                    </p>

                    <h2
                      className="mt-2 text-2xl font-black sm:text-3xl"
                      style={{
                        color: theme.text,
                      }}
                    >
                      {region === "oceania" ? "What’s cooking?" : "Share Your Inspired Creation"}
                    </h2>

                    <p
                      className="mt-2 max-w-2xl leading-relaxed"
                      style={{
                        color: theme.mutedText,
                      }}
                    >
                      {region === "oceania" ? "Made something delicious? Share your recipe and become part of our Oceania cookbook." : `Cooked something inspired by ${regionName}? Share your dish, the story behind it and a photo with the Culture Kitchen.`}
                    </p>
                  </div>
                </div>

                <div
                  className="flex shrink-0 items-center gap-3 text-sm font-black uppercase tracking-[0.15em]"
                  style={{
                    color: theme.primary,
                  }}
                >
                  {showSubmissionForm ? "Close" : region === "oceania" ? "Add your creation" : "Open form"}

                  <span
                    className={`text-xl transition-transform duration-300 ${
                      showSubmissionForm ? "rotate-180" : ""
                    }`}
                  >
                    ↓
                  </span>
                </div>
              </div>
              {region === "oceania" && (<svg className="kitchen-community-flower" viewBox="0 0 130 140" aria-hidden="true" focusable="false">
  <g transform="translate(65 70)">
    {[0, 72, 144, 216, 288].map(angle => <ellipse key={angle} cy="-32" rx="23" ry="35" fill="#E72D78" transform={`rotate(${angle})`} />)}
    <circle r="17" fill="#F47C27" /><circle r="7" fill="#FFF4DF" />
  </g>
</svg>)}
            </button>

            {showSubmissionForm && (
              <div className="mt-6">
                <CultureKitchenSubmissionForm
                  region={region}
                  countries={countries}
                  theme={theme}
                />
              </div>
            )}
          </section>

          {/* APPROVED CREATIONS */}
          <div
            className="rounded-[3.2rem_2.1rem_2.8rem_2.4rem] px-2 py-2 sm:px-3 sm:py-3 kitchen-community-gallery"
            style={{
              backgroundColor: `${theme.surface}45`,
            }}
          >
            <CultureKitchenGallery region={region} theme={theme} />
          </div>
        </div>
      </section>
    </main>
  );
}
