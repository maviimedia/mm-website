import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Maviimedia builds businesses from ideas through technology. Based in Camp, Pune.",
};

const journey = [
  {
    id: "01",
    stage: "Idea",
    title: "Your idea, understood properly",
    description:
      "We start with the business, not the screens. Who it serves, how it earns, and what the first version must prove.",
  },
  {
    id: "02",
    stage: "Build",
    title: "Product and technology together",
    description:
      "Design, software and systems built as one complete product, ready for real users and real operations.",
  },
  {
    id: "03",
    stage: "Launch",
    title: "Live in the market, on time",
    description:
      "Strict timelines and clear communication take the product to your customers without last-minute chaos.",
  },
  {
    id: "04",
    stage: "Grow",
    title: "Support after launch",
    description:
      "Launch is the starting line. We stay as your technology partner with 24/7 client support as the business grows.",
  },
];

const clients = [
  { name: "APNA", logo: "/clients/APNA.png" },
  { name: "EDFORCE", logo: "/clients/EDFORCE.png" },
  { name: "GODREJ", logo: "/clients/GODREJ.png" },
  { name: "KLONOO", logo: "/clients/KLONOO.png" },
  { name: "KYROS", logo: "/clients/KYROS.png" },
  { name: "Laptop Studio", logo: "/clients/LAPTOP%20STUDIO.png" },
  { name: "LOCOLAYER", logo: "/clients/LOCOLAYER.png" },
  { name: "Retro Station", logo: "/clients/RETRO%20STATION.png" },
  { name: "SOUL", logo: "/clients/SOUL.png" },
  { name: "XTL", logo: "/clients/XTL.png" },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white px-6 py-14 text-black lg:px-10 lg:py-20">
      <div className="mavii_wrap">
        <h1 className="max-w-2xl font-['ArizonaFlare'] text-3xl font-light leading-tight sm:text-4xl">
          We build businesses from ideas, through technology. Based in Camp,
          Pune.
        </h1>

        <div className="mt-16 grid gap-10 lg:grid-cols-[420px_1fr] lg:gap-16">
          <div className="overflow-hidden rounded-[10px] bg-black/[0.04]">
            <img
              src="/shahid_khan_founder.webp"
              alt="Shahid Khan, Founder of Maviimedia"
              className="aspect-[4/5] h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center">
            <h2 className="font-['ArizonaFlare'] text-4xl font-light leading-tight">
              Founder Message
            </h2>
            <p className="mt-6 font-['ArizonaFlare'] text-3xl font-light leading-snug sm:text-4xl">
              &ldquo;You bring the idea. We take responsibility for building
              the business around it — product, technology, launch and support,
              as your true partner.&rdquo;
            </p>
            <p className="mt-8 text-base font-medium">Shahid Khan</p>
            <p className="mt-1 text-sm text-[#6e6e6e]">Founder, Maviimedia</p>
          </div>
        </div>

        <div className="mt-24">
          <h2 className="font-['ArizonaFlare'] text-4xl font-light leading-tight">
            Our Journey
          </h2>
          <div className="relative mt-12">
            <div className="absolute bottom-0 left-[7px] top-0 w-px bg-black/15 lg:left-1/2" />
            {journey.map((step, index) => (
              <article
                key={step.id}
                className="relative grid gap-3 pb-14 pl-10 last:pb-0 lg:grid-cols-2 lg:gap-24 lg:pl-0"
              >
                <span className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full bg-black lg:left-1/2 lg:-translate-x-1/2" />
                <div className={index % 2 === 1 ? "lg:order-2" : "lg:text-right"}>
                  <p className="font-['ArizonaFlare'] text-2xl font-light leading-tight">
                    {step.id}. {step.stage}
                  </p>
                  <p className="mt-2 font-['ArizonaFlare'] text-2xl font-light leading-tight text-black/85">
                    {step.title}
                  </p>
                </div>
                <p
                  className={
                    index % 2 === 1
                      ? "text-sm leading-6 text-[#6e6e6e] lg:order-1 lg:ml-auto lg:max-w-md lg:text-right"
                      : "max-w-md text-sm leading-6 text-[#6e6e6e]"
                  }
                >
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-24">
          <h2 className="font-['ArizonaFlare'] text-4xl font-light leading-tight">
            Beloved Clients
          </h2>
          <div className="mt-10 grid grid-cols-2 border-l border-t border-black/10 sm:grid-cols-3 lg:grid-cols-5">
            {clients.map((client) => (
              <div
                key={client.name}
                className="flex h-28 items-center justify-center border-b border-r border-black/10 px-6"
              >
                <img
                  src={client.logo}
                  alt={client.name}
                  className="max-h-24 w-auto object-contain brightness-0 opacity-60 transition-opacity duration-200 hover:opacity-100"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}