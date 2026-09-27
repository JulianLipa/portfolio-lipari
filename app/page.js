import IntroPanel from "./components/organisms/IntroPanel";
import HeroPanel from "./components/organisms/HeroPanel";
import ProjectsCarousel from "./components/organisms/ProjectsCarousel";

export default function Home() {
  return (
    <main className="p-8 flex items-center justify-center">
      <div
        className="w-full flex flex-col gap-4 sm:grid sm:grid-cols-[1fr_2fr] sm:gap-x-4 sm:gap-y-8"
        style={{
          gridTemplateAreas: "'intro hero' 'intro projects'",
        }}
      >
        <div className="order-2 sm:order-none w-full" style={{ gridArea: "intro" }}>
          <IntroPanel />
        </div>
        <div className="order-1 sm:order-none w-full" style={{ gridArea: "hero" }}>
          <HeroPanel />
        </div>
        <div className="order-3 sm:order-none w-full" style={{ gridArea: "projects" }}>
          <ProjectsCarousel />
        </div>
      </div>
    </main>
  );
}
