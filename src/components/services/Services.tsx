import dynamic from "next/dynamic";

const GetFoundSection = dynamic(() => import("./GetFoundSection").then((m) => m.GetFoundSection));
const GetTrustedSection = dynamic(() => import("./GetTrustedSection").then((m) => m.GetTrustedSection));
const GetBuiltSection = dynamic(() => import("./GetBuiltSection").then((m) => m.GetBuiltSection));

/** Server-rendered for SEO, with each chapter's JavaScript split into its own chunk. */
export function Services() {
  return (
    <div id="services" className="relative">
      <h2 className="sr-only">Services</h2>
      <GetFoundSection />
      <GetTrustedSection />
      <GetBuiltSection />
    </div>
  );
}
