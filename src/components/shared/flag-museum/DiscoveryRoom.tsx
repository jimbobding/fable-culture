import Link from "next/link";

export type MuseumChallenge = {
  id: string;
  title: string;
  description: string;
  href: string;
  preview: { type: "flags"; images: string[] } | { type: "map"; image: string };
};

type Props = {
  challenges: MuseumChallenge[];
};

export default function DiscoveryRoom({ challenges }: Props) {
  return (
    <section className="bg-[#d8cebd] px-5 py-20 text-[#203d3b] sm:px-10">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <p className="text-xs font-bold uppercase tracking-[.35em] text-[#8a6847]">
            Put your knowledge to the test
          </p>

          <h2 className="mt-5 font-serif text-5xl sm:text-6xl">
            The Discovery Room
          </h2>

          <p className="mt-5 text-lg text-[#52615d]">
            Explore. Investigate. Challenge yourself.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {challenges.map((challenge, index) => (
            <Link
              key={challenge.id}
              href={challenge.href}
              className="group flex flex-col border border-[#9d8260] bg-[#f4ead7] p-3 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-xl focus-visible:outline focus-visible:outline-4 motion-reduce:transform-none"
            >
              <div className="flex h-full flex-col border border-[#bba47a] p-5">
                <p className="border-b border-[#bba47a] pb-4 text-center text-xs font-bold uppercase tracking-[.25em] text-[#8a6847]">
                  Challenge No. {String(index + 1).padStart(2, "0")}
                </p>

                <div className="relative mt-6 flex aspect-[4/3] items-center justify-center overflow-hidden bg-[#e9e1d3] p-4">
                  {challenge.preview.type === "flags" ? (
                    <div className="grid w-full grid-cols-3 gap-3">
                      {challenge.preview.images.map((image, i) => (
                        <div
                          key={`${image}-${i}`}
                          className="flex aspect-[3/2] items-center justify-center border-[3px] border-[#b89a6e] bg-white p-1 shadow-md transition-transform duration-300 group-hover:-translate-y-1"
                        >
                          <img
                            src={image}
                            alt=""
                            className="h-full w-full object-contain"
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <img
                      src={challenge.preview.image}
                      alt=""
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </div>

                <h3 className="mt-7 text-center font-serif text-3xl sm:text-4xl">
                  {challenge.title}
                </h3>

                <p className="mb-8 mt-4 text-center leading-relaxed text-[#52615d]">
                  {challenge.description}
                </p>

                <div className="mt-auto flex items-center justify-between bg-[#203d3b] px-6 py-4 font-bold text-[#f4ead7] transition-colors group-hover:bg-[#355b50]">
                  <span>Enter challenge</span>
                  <span className="text-2xl">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
