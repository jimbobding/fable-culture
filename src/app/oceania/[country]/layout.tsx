import type { ReactNode } from "react";

const photoCreditCountries = new Set([
  "micronesia", "marshall-islands", "palau", "nauru", "tuvalu", "vanuatu",
]);

export default async function OceaniaCountryLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ country: string }>;
}) {
  const { country } = await params;

  return (
    <>
      {children}
      {photoCreditCountries.has(country) && (
        <footer className="bg-[#edf4ef] px-5 py-5 text-center text-sm text-[#204743]">
          <a
            href={`/images/continents/oceania/countries/country-repair-credits.html#${country}`}
            className="font-semibold underline underline-offset-4"
          >
            Photograph credits and research sources
          </a>
        </footer>
      )}
    </>
  );
}
