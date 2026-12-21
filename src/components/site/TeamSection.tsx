import { Reveal } from "./Reveal";
import veritePortrait from "@/assets/team/Byiringiro-verite.jpeg";
import thomasPortrait from "@/assets/team/Thomas-Bazarusanga.jpg";
import dejenPortrait from "@/assets/team/Dejen-Weldu-Weldeyohannes.jpg";
import kibruPortrait from "@/assets/team/Kibru-Bekele.jpg";
import irizaPortrait from "@/assets/team/Iriza-Gladys.jpg";
import nkwanziPortrait from "@/assets/team/Nkwanzi-Promise.jpg";
import bendaPortrait from "@/assets/team/Benda-clement.jpeg";
import abijiruPortrait from "@/assets/team/Abijiru-izabayo-lois.jpeg";
import placidiePortrait from "@/assets/team/Umukunzi-placidie.jpeg";

type TeamMember = {
  name: string;
  profession?: string;
  role: string;
  image?: string;
  imagePosition?: string;
};

const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Thomas Bazarusanga",
    role: "Chairman",
    image: thomasPortrait,
  },
  {
    name: "Mr.Dejen Weldu Weldeyohannes",
    role: "CEO",
    image: dejenPortrait,
  },
  {
    name: "Kibru Bekele",
    role: "Business Development Manager",
    image: kibruPortrait,
  },
  {
    name: "Iriza Gladys",
    role: "Admin & HR Lead",
    image: irizaPortrait,
  },
  {
    name: "Benda Clement",
    role: "Responsible Pharmacist",
    image: bendaPortrait,
  },
  {
    name: "Abijiru Izabayo Lois",
    role: "Medical Representative — Sexual and Reproductive Health Products",
    image: abijiruPortrait,
  },
  {
    name: "Umukunzi Placidie",
    role: "Agrovet",
    image: placidiePortrait,
    imagePosition: "center top",
  },
  {
    name: "Nkwanzi Promise",
    role: "Storekeeper & Tele sales Officer",
    image: nkwanziPortrait,
  },
  {
    name: "Byiringiro Verite",
    profession: "Microbiologist",
    role: "Medical Representative — Medical Devices & Equipment",
    image: veritePortrait,
  },
];

export function TeamSection() {
  return (
    <section className="relative isolate overflow-hidden bg-primary-deep py-16 text-primary-foreground md:py-24">
      <div
        className="absolute -right-20 -top-20 size-72 rounded-full bg-agro/20 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-site relative">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-sidebar-primary">
            The people of F-Solutions
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-5xl">Meet our team</h2>
          <p className="mt-4 leading-relaxed text-primary-foreground/75">
            Our team brings together leadership, administration, pharmacy, operations, and medical
            equipment expertise.
          </p>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-5">
          {TEAM_MEMBERS.map((member, index) => (
            <Reveal
              key={member.name}
              delay={index * 100}
              className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(25%-0.9375rem)]"
            >
              <article className="group h-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-card transition-transform duration-300 hover:-translate-y-1">
                <div className="relative aspect-square overflow-hidden bg-white">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={`Portrait of ${member.name}`}
                      loading="lazy"
                      style={
                        member.imagePosition ? { objectPosition: member.imagePosition } : undefined
                      }
                      className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div
                      role="img"
                      aria-label={`Portrait of ${member.name} coming soon`}
                      className="flex size-full flex-col items-center justify-center bg-linear-to-br from-white/15 via-primary/30 to-accent/20 text-white"
                    >
                      <span
                        aria-hidden="true"
                        className="grid size-20 place-items-center rounded-full border border-white/40 bg-white/10 font-display text-3xl font-semibold shadow-lg backdrop-blur md:size-24"
                      >
                        {member.name
                          .split(/\s+/)
                          .slice(0, 2)
                          .map((part) => part[0])
                          .join("")}
                      </span>
                      <span className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground/75">
                        Portrait coming soon
                      </span>
                    </div>
                  )}
                  <span
                    className="absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-primary-deep/60 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute right-4 top-4 rounded-full border border-white/60 bg-primary-deep/70 px-3 py-1 text-xs font-semibold text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="p-5">
                  {member.profession && (
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-sidebar-primary">
                      {member.profession}
                    </p>
                  )}
                  <h3 className="mt-2 font-display text-lg font-bold text-white">{member.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-primary-foreground/75">
                    {member.role}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
