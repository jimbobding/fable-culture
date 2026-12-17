import Link from "next/link";

const paths = [
  {
    title: "Journey Through Country",
    culture: "Aboriginal Australia",
    description: "Explore ancient and continuing cultures, connections to Country, knowledge of the land and Aboriginal art.",
    image: "/images/continents/oceania/countries/australia/uluru-red-centre-landscape.jpg",
    alt: "Uluru at sunset",
    href: "/oceania/deep-dives/journey-through-country",
    style: "bg-[#713b29] text-[#fff0d7]",
  },
  {
    title: "Journey Through Aotearoa",
    culture: "Māori Aotearoa",
    description: "Explore ocean voyages, fortified pā, haka, treasured objects and living Māori traditions.",
    image: "/images/continents/oceania/countries/new-zealand/fact-file/maori-marae-meeting-house.jpg",
    alt: "Māori meeting house",
    href: "/oceania/deep-dives/journey-through-aotearoa",
    style: "bg-[#1b4837] text-[#edf5e4]",
  },
];

export default function LivingCulturesPage() {
  return (
    <main className="min-h-screen bg-[#f5efe0] px-5 py-8 text-[#183b37] sm:py-12">
      <div className="mx-auto max-w-5xl">
        <Link href="/oceania" className="font-bold underline underline-offset-4">← Oceania</Link>
        <h1 className="mt-8 text-4xl font-black tracking-tight sm:text-6xl">Living Cultures</h1>
        <p className="mt-3 max-w-2xl text-lg">Choose one of two cultural journeys, each with its own story.</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {paths.map(path => (
            <Link key={path.href} href={path.href} className={`group overflow-hidden rounded-[2rem] shadow-lg transition hover:-translate-y-1 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 ${path.style}`}>
              <img src={path.image} alt={path.alt} className="aspect-[4/3] w-full object-cover" />
              <div className="p-6 sm:p-7">
                <p className="text-sm font-bold uppercase tracking-wide">{path.culture}</p>
                <h2 className="mt-3 text-3xl font-black">{path.title}</h2>
                <p className="mt-3 leading-relaxed">{path.description}</p>
                <span className="mt-6 inline-block rounded-full bg-white px-5 py-3 font-bold text-[#183b37]">Explore →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
