import { T } from "@/components/i18n/text";
import Link from "next/link";

type ProductBuyerGuideProps = {
  name: string;
  model: string;
  applications: string[];
};

export function ProductBuyerGuide({
  name,
  model,
  applications,
}: ProductBuyerGuideProps) {
  const highlightedApplications = applications.slice(0, 3).join(", ");
  const primaryApplication = applications[0] ?? "SF6 gas maintenance";

  return (
    <section className="border-y bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <div>
            <h2 className="mb-4 text-2xl font-bold text-slate-900 sm:text-3xl">
              <T id="txt_990b616fffb0" /> {name} <T id="txt_1e489684f14e" /> </h2>
            <p className="mb-4 text-base leading-7 text-slate-600">
              {name} ({model}<T id="txt_5826e21dad46" /> {primaryApplication.toLowerCase()} <T id="txt_49e576633bee" /> </p>
            <p className="text-base leading-7 text-slate-600">
              <T id="txt_9d821fc1d670" /> {highlightedApplications}<T id="txt_ce2b56a1d279" /> </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="mb-4 text-lg font-semibold text-slate-900">
              <T id="txt_077227716d3e" /> </h3>
            <ul className="space-y-3 text-slate-600">
              <li><T id="txt_05c40400da51" /></li>
              <li><T id="txt_1a2858cedba2" /></li>
              <li>
                <T id="txt_76019ed9718a" />{" "}
                <Link href="/products" className="font-medium text-blue-700 hover:underline">
                  <T id="txt_fe2e66e6e5ba" /> </Link>{" "}
                <T id="txt_799cade94c15" />{" "}
                <Link href="/contact" className="font-medium text-blue-700 hover:underline">
                  <T id="txt_d8b4b6289dd5" /> </Link>.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
