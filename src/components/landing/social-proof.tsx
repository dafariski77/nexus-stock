import { Component } from "lucide-react";

const companies = [
  { name: "Acme Corp", logo: Component },
  { name: "Globex", logo: Component },
  { name: "Soylent Corp", logo: Component },
  { name: "Initech", logo: Component },
  { name: "Umbrella Corp", logo: Component },
];

export function SocialProof() {
  return (
    <section className="py-20 border-y border-zinc-100 bg-zinc-950 text-zinc-400">
      <div className="container mx-auto px-6 text-center">
        <p className="text-sm font-medium  mb-8">TRUSTED BY INNOVATIVE TEAMS</p>
        <div className="flex flex-wrap justify-center items-center gap-12">
          {companies.map((company, index) => (
            <div key={index} className="flex items-center gap-2 group">
              <company.logo className="h-8 w-8" />
              <span className="text-xl font-bold">{company.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
