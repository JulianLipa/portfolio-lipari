"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Tooltip from "../atoms/Tooltip";
import IconButton from "../atoms/IconButton";
import FilterChip from "../atoms/FilterChip";
import LanguageSwitcher from "../atoms/LanguageSwitcher";
import ThemeSwitcher from "../atoms/ThemeSwitcher";
import TransitionText from "../atoms/TransitionText";
import RollText from "../atoms/RollText";
import Collapse from "../atoms/Collapse";
import Confetti from "../atoms/Confetti";
import CheckIcon from "../atoms/CheckIcon";
import ChevronIcon from "../atoms/ChevronIcon";
import CloseIcon from "../atoms/CloseIcon";
import SunIcon from "../atoms/SunIcon";
import MoonIcon from "../atoms/MoonIcon";
import { fieldClass, choiceChipClass } from "../atoms/formStyles";
import CarouselArrows from "../molecules/CarouselArrows";
import CopyToggleIcon from "../molecules/CopyToggleIcon";
import EmailCopy from "../molecules/EmailCopy";
import RotatingWords from "../molecules/RotatingWords";
import TechStack from "../molecules/TechStack";
import SocialLinks from "../molecules/SocialLinks";
import ProjectCard from "../molecules/ProjectCard";
import UiKitCard from "../molecules/UiKitCard";
import ColorPalette from "../molecules/ColorPalette";
import Skeleton from "../atoms/Skeleton";
import SkeletonLayout from "./SkeletonLayout";
import {
  AUDIENCE,
  CHANGELOG,
  COMPONENT_INDEX,
  CONTRIBUTE,
  DONE,
  LINKS,
  OBJECTIVE,
  PRINCIPLES,
  SUPPORT,
  UI_KIT_UPDATED,
  UI_KIT_VERSION,
  VERSIONING,
} from "../../data/uiKitDocs";
import { useLanguage } from "../../i18n/LanguageContext";
import { BUDGETS, MIN_DESCRIPTION } from "../../lib/contact";

const SECTIONS = [
  ["documentacion", "Documentación"],
  ["colores", "Color"],
  ["tipografia", "Tipografía"],
  ["espaciado", "Espaciado, radios y sombras"],
  ["superficies", "Superficies"],
  ["botones", "Botones"],
  ["chips", "Chips y badges"],
  ["formularios", "Formularios"],
  ["cards", "Cards"],
  ["iconos", "Íconos"],
  ["navegacion", "Navegación"],
  ["feedback", "Feedback y overlays"],
  ["animaciones", "Animaciones"],
  ["carga", "Carga y skeleton"],
  ["accesibilidad", "Accesibilidad"],
  ["componentes", "Índice de componentes"],
  ["versiones", "Versiones"],
];

const TOKENS = [
  ["--negro", "#212121", "#f2f2f2", "Texto principal, bordes en hover/activo"],
  ["--gris", "#cfcfcf", "#4b4b4f", "Texto secundario, bordes en reposo"],
  ["--azul", "#0000ff", "#0000ff", "Acento de marca (nombre, avisos)"],
  ["--bg", "#ffffff", "#121212", "Fondo del body"],
  ["--surface", "#ffffff", "#1c1c1e", "Paneles, cards, chips"],
  ["--surface-muted", "#f3f3f3", "#232326", "Placeholders, código inline"],
  ["--error", "#d92d20", "#f97066", "Errores de validación"],
  ["--success", "#16a34a", "#4ade80", "Confirmaciones"],
  ["--tooltip-bg", "#212121", "#f2f2f2", "Fondo del tooltip"],
  ["--tooltip-fg", "#ffffff", "#121212", "Texto del tooltip"],
];

const TYPE_SCALE = [
  ["text-4xl", "titulo", "Título de página / nombre", "text-4xl"],
  ["text-2xl", "titulo", "Título de sección (h2)", "text-2xl"],
  ["text-xl", "titulo", "Título de card (h3)", "text-xl"],
  ["text-lg", "titulo", "Subtítulo / título de documento", "text-lg"],
  ["text-xl", "txt", "Bajada de proyecto", "text-xl"],
  ["text-base", "txt", "Texto corrido (por defecto)", ""],
  ["text-sm", "txt", "Chips, ayudas, contadores", "text-sm"],
  ["text-xs", "txt", "Tooltips, badges", "text-xs"],
  ["text-[.85em]", "txt", "Tags y metadatos", "text-[.85em]"],
];

const SURFACES = [
  ["panel", "Card flotante siempre", "padding 2rem · radio 1.5rem · sombra"],
  [
    "slide-panel",
    "Card en móvil, plana desde sm",
    "una por slide del carrusel",
  ],
  ["panel-sm", "Plana en móvil, card desde sm", "envuelve slides apiladas"],
];

const RADII = [
  ["rounded-md", "Tooltip"],
  ["rounded-xl", "Inputs, EmailCopy"],
  ["rounded-2xl", "Cards, imágenes"],
  ["rounded-3xl", "Paneles (1.5rem)"],
  ["rounded-full", "Botones, chips, íconos"],
];

const SPACING = [
  ["gap-1", "4px", "Ícono + texto"],
  ["gap-2", "8px", "Chips, controles contiguos"],
  ["gap-3", "12px", "Campos relacionados"],
  ["gap-5", "20px", "Campos de formulario"],
  ["gap-8", "32px", "Padding de panel / entre secciones"],
];

const ICONS = [
  ["CheckIcon", <CheckIcon key="c" />],
  ["ChevronIcon left", <ChevronIcon key="l" direction="left" />],
  ["ChevronIcon right", <ChevronIcon key="r" direction="right" />],
  ["CloseIcon", <CloseIcon key="x" />],
  ["SunIcon", <SunIcon key="s" />],
  ["MoonIcon", <MoonIcon key="m" />],
];

const DEMO_PALETTE = [
  {
    title: "Portfolio",
    colors: [
      { name: "Negro", role: "Texto", value: "var(--negro)" },
      { name: "Gris", role: "Bordes", value: "var(--gris)" },
      { name: "Azul", role: "Acento", value: "var(--azul)" },
    ],
  },
];

const btn = {
  primary:
    "roll-host txt cursor-pointer rounded-full border border-(--negro) bg-(--negro) px-4 py-2 text-(--surface) focus-ring disabled:cursor-not-allowed disabled:opacity-40",
  secondary:
    "roll-host txt cursor-pointer rounded-full border border-(--gris) bg-(--surface) px-4 py-2 transition-colors duration-300 sm:hover:border-(--negro) focus-ring disabled:cursor-not-allowed disabled:opacity-40",
};

function Section({ id, title, intro, children }) {
  return (
    <section id={id} className="panel scroll-mt-8 flex flex-col gap-6">
      <header className="flex flex-col gap-2">
        <h2 className="titulo text-2xl">{title}</h2>
        {intro && <p className="txt text-(--gris)">{intro}</p>}
      </header>
      {children}
    </section>
  );
}

function Demo({ title, code, children, className = "" }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="titulo text-lg">{title}</h3>
        {code && (
          <code className="txt rounded-md bg-(--surface-muted) px-2 py-0.5 text-[.85em]">
            {code}
          </code>
        )}
      </div>
      <div
        className={`flex flex-wrap items-center gap-4 rounded-2xl border border-(--gris) p-5 ${className}`}
      >
        {children}
      </div>
    </div>
  );
}

// A titled block inside a documentation section.
function Block({ title, children }) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="titulo text-lg">{title}</h3>
      {children}
    </div>
  );
}

function StateLabel({ children }) {
  return (
    <span className="txt block w-full text-xs tracking-wide text-(--gris) uppercase">
      {children}
    </span>
  );
}

export default function UiKitView() {
  const { localize } = useLanguage();
  const [activeSection, setActiveSection] = useState(SECTIONS[0][0]);
  const [chip, setChip] = useState("UX/UI");
  const [open, setOpen] = useState(false);
  const [confetti, setConfetti] = useState(0);
  const [word, setWord] = useState(0);
  const [budget, setBudget] = useState(BUDGETS[1]);
  const [desc, setDesc] = useState("");
  const [shake, setShake] = useState(0);
  const [copied, setCopied] = useState(false);
  const words = ["Diseño", "Design", "Diseñar"];

  // Scroll-spy: the section crossing the upper part of the viewport is active.
  useEffect(() => {
    const visible = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) =>
          e.isIntersecting
            ? visible.add(e.target.id)
            : visible.delete(e.target.id),
        );
        const first = SECTIONS.find(([id]) => visible.has(id));
        if (first) setActiveSection(first[0]);
      },
      { rootMargin: "-10% 0px -60% 0px" },
    );
    SECTIONS.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const descOk = desc.length >= MIN_DESCRIPTION;

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 p-6 sm:p-8">
      <Confetti fire={confetti} />

      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-2">
          <Link
            href={localize("/")}
            className="roll-host txt flex w-fit items-center gap-1 text-(--gris) transition-colors duration-300 sm:hover:text-(--negro) focus-ring rounded"
          >
            <ChevronIcon direction="left" />
            <RollText text="Volver al portfolio" />
          </Link>
          <h1 className="titulo text-4xl font-black text-(--azul)">UI Kit</h1>
          <p className="txt max-w-2xl text-(--negro)">
            Sistema de diseño del portfolio de Julián Lipari. Todos los
            componentes son los reales del sitio y reaccionan al tema y al
            idioma. Cambiá el tema con los controles de arriba para ver los dos
            modos.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <ThemeSwitcher />
          <LanguageSwitcher />
        </div>
      </header>

      <div className="grid gap-8 lg:grid-cols-[14rem_1fr]">
        <nav aria-label="Secciones del UI kit" className="hidden lg:block">
          <ul className="sticky top-8 flex flex-col gap-1">
            {SECTIONS.map(([id, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={id === activeSection ? "true" : undefined}
                  className={`roll-host txt block py-1 transition-colors duration-300 ${
                    id === activeSection
                      ? "text-(--negro)"
                      : "text-(--gris) sm:hover:text-(--negro)"
                  }`}
                >
                  <RollText text={label} />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex min-w-0 flex-col gap-8">
          {/* ───────────── DOCUMENTACIÓN ───────────── */}
          <Section
            id="documentacion"
            title="Documentación"
            intro={`Versión ${UI_KIT_VERSION} · actualizado ${UI_KIT_UPDATED}. Fuente de verdad de la interfaz del sitio: tokens, componentes, reglas de uso y de calidad.`}
          >
            <Block title="Objetivo">
              <p className="txt">{OBJECTIVE}</p>
            </Block>

            <Block title="A quién sirve">
              <dl className="txt grid gap-x-6 gap-y-2 sm:grid-cols-[auto_1fr]">
                {AUDIENCE.map(([who, what]) => (
                  <div key={who} className="contents">
                    <dt className="font-semibold">{who}</dt>
                    <dd className="text-(--gris)">{what}</dd>
                  </div>
                ))}
              </dl>
            </Block>

            <Block title="Principios de diseño">
              <ul className="grid list-none gap-3 sm:grid-cols-2">
                {PRINCIPLES.map(([name, text], i) => (
                  <li
                    key={name}
                    className="flex gap-3 rounded-2xl border border-(--gris) p-4"
                  >
                    <span className="titulo text-(--gris)">{i + 1}</span>
                    <span className="txt">
                      <strong className="font-semibold">{name}.</strong> {text}
                    </span>
                  </li>
                ))}
              </ul>
            </Block>

            <Block title="Compatibilidad">
              <div className="overflow-x-auto rounded-2xl border border-(--gris)">
                <table className="txt w-full min-w-[32rem] text-left">
                  <thead className="bg-(--surface-muted)">
                    <tr>
                      <th className="p-3 font-semibold">Objetivo</th>
                      <th className="p-3 font-semibold">Alcance</th>
                      <th className="p-3 font-semibold">Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SUPPORT.map(([a, b, c]) => (
                      <tr key={a} className="border-t border-(--gris)">
                        <td className="p-3">{a}</td>
                        <td className="p-3 text-(--gris)">{b}</td>
                        <td className="p-3">{c}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Block>

            <Block title="Cómo agregar un componente">
              <ol className="txt flex list-decimal flex-col gap-1.5 pl-5">
                {CONTRIBUTE.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </Block>

            <Block title="Definición de “hecho”">
              <ul className="txt flex flex-col gap-1.5">
                {DONE.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="text-(--success)">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </Block>

            <Block title="Versionado del kit">
              <dl className="txt grid gap-x-6 gap-y-2 sm:grid-cols-[auto_1fr]">
                {VERSIONING.map(([k, v]) => (
                  <div key={k} className="contents">
                    <dt className="font-semibold">{k}</dt>
                    <dd className="text-(--gris)">{v}</dd>
                  </div>
                ))}
              </dl>
            </Block>

            <Block title="Recursos en el repositorio">
              <ul className="txt grid list-none gap-2 sm:grid-cols-2">
                {LINKS.map(([label, file]) => (
                  <li key={file} className="flex flex-wrap items-baseline gap-2">
                    <span>{label}</span>
                    <code className="rounded-md bg-(--surface-muted) px-2 py-0.5 text-[.85em]">
                      {file}
                    </code>
                  </li>
                ))}
              </ul>
            </Block>
          </Section>

          {/* ───────────── COLOR ───────────── */}
          <Section
            id="colores"
            title="Color"
            intro="Tokens CSS definidos en :root y redefinidos en [data-theme='dark']. En Tailwind: text-(--negro), bg-(--surface), border-(--gris)."
          >
            <ul className="grid list-none grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {TOKENS.map(([name, light, dark, use]) => (
                <li
                  key={name}
                  className="flex flex-col overflow-hidden rounded-2xl border border-(--gris) bg-(--surface)"
                >
                  <div
                    className="h-16 w-full border-b border-(--gris)"
                    style={{ backgroundColor: `var(${name})` }}
                    role="img"
                    aria-label={name}
                  />
                  <div className="txt flex flex-col gap-1 p-3">
                    <code className="font-semibold">{name}</code>
                    <span className="text-[.85em] text-(--gris)">{use}</span>
                    <span className="text-[.85em]">
                      Claro <code>{light}</code>
                    </span>
                    <span className="text-[.85em]">
                      Oscuro <code>{dark}</code>
                    </span>
                  </div>
                </li>
              ))}
            </ul>
            <Demo
              title="Paleta de proyecto"
              code="<ColorPalette palettes />"
              className="block"
            >
              <ColorPalette palettes={DEMO_PALETTE} />
            </Demo>
          </Section>

          {/* ───────────── TIPOGRAFÍA ───────────── */}
          <Section
            id="tipografia"
            title="Tipografía"
            intro="Dos familias: Stack Sans Headline (.titulo) para títulos y 42dot Sans (.txt) para todo el texto corrido."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2 rounded-2xl border border-(--gris) p-5">
                <code className="txt text-[.85em] text-(--gris)">.titulo</code>
                <p className="titulo text-4xl">Aa Bb Cc</p>
                <p className="titulo text-lg">Stack Sans Headline · 200–700</p>
                <p className="titulo text-lg font-black">Black 900 (nombre)</p>
              </div>
              <div className="flex flex-col gap-2 rounded-2xl border border-(--gris) p-5">
                <code className="txt text-[.85em] text-(--gris)">.txt</code>
                <p className="txt text-4xl">Aa Bb Cc</p>
                <p className="txt text-lg">42dot Sans · 100–900 variable</p>
                <p className="txt text-lg font-semibold">Semibold 600</p>
              </div>
            </div>

            <div className="flex flex-col divide-y divide-(--gris) rounded-2xl border border-(--gris)">
              {TYPE_SCALE.map(([size, family, use, cls]) => (
                <div
                  key={`${family}-${size}-${use}`}
                  className="flex flex-col gap-1 p-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <p className={`${family} ${cls} min-w-0`}>{use}</p>
                  <code className="txt shrink-0 text-[.85em] text-(--gris)">
                    .{family} {size}
                  </code>
                </div>
              ))}
            </div>

            <Demo title="Texto corrido y enlaces" className="block">
              <p className="txt max-w-prose">
                Diseño y construyo productos digitales con foco en las metas de
                tu negocio. El texto usa <code>.txt</code> con interlineado por
                defecto de Tailwind. Un{" "}
                <a href="#tipografia" className="underline">
                  enlace en línea
                </a>{" "}
                va subrayado, y el <code>código inline</code> usa{" "}
                <code>--surface-muted</code>.
              </p>
            </Demo>
          </Section>

          {/* ───────────── ESPACIADO ───────────── */}
          <Section
            id="espaciado"
            title="Espaciado, radios y sombras"
            intro="Escala de Tailwind (múltiplos de 4px). Breakpoint único: sm = 640px (mobile-first)."
          >
            <div className="grid gap-4 lg:grid-cols-2">
              <Demo title="Espaciado" className="block">
                <ul className="flex list-none flex-col gap-3">
                  {SPACING.map(([cls, px, use]) => (
                    <li key={cls} className="txt flex items-center gap-3">
                      <span
                        className="h-3 rounded bg-(--azul)"
                        style={{ width: px }}
                      />
                      <code>{cls}</code>
                      <span className="text-(--gris)">
                        {px} · {use}
                      </span>
                    </li>
                  ))}
                </ul>
              </Demo>
              <Demo title="Radios" className="block">
                <ul className="flex list-none flex-wrap gap-4">
                  {RADII.map(([cls, use]) => (
                    <li
                      key={cls}
                      className="txt flex flex-col items-center gap-2 text-center text-[.85em]"
                    >
                      <span
                        className={`h-14 w-14 border border-(--negro) ${
                          cls === "rounded-3xl" ? "rounded-3xl" : cls
                        }`}
                      />
                      <code>{cls}</code>
                      <span className="text-(--gris)">{use}</span>
                    </li>
                  ))}
                </ul>
              </Demo>
            </div>
            <Demo title="Sombra de panel" code="0 0 20px var(--shadow-color)">
              <div className="panel txt max-w-xs">
                Sombra difusa sin desplazamiento; más densa en modo oscuro.
              </div>
            </Demo>
          </Section>

          {/* ───────────── SUPERFICIES ───────────── */}
          <Section
            id="superficies"
            title="Superficies"
            intro="Tres clases comparten el mismo bloque base en globals.css. Redimensioná la ventana para ver cómo cambian slide-panel y panel-sm."
          >
            <div className="grid gap-4 md:grid-cols-3">
              {SURFACES.map(([cls, desc, detail]) => (
                <div
                  key={cls}
                  className="flex flex-col gap-3 rounded-2xl bg-(--surface-muted) p-4"
                >
                  <div className={`${cls} txt`}>
                    <code>.{cls}</code>
                    <p className="mt-2 text-(--gris)">{detail}</p>
                  </div>
                  <p className="txt text-[.85em]">{desc}</p>
                </div>
              ))}
            </div>
          </Section>

          {/* ───────────── BOTONES ───────────── */}
          <Section
            id="botones"
            title="Botones"
            intro="Pastillas con borde de 1px. El texto usa RollText: al hacer hover cada carácter sube y entra su copia desde abajo (solo con hover, desde sm)."
          >
            <Demo title="Primario" code="roll-host … bg-(--negro)">
              <button type="button" className={btn.primary}>
                <RollText text="Contame tu proyecto" />
              </button>
              <button type="button" className={btn.primary} disabled>
                <RollText text="Deshabilitado" />
              </button>
            </Demo>
            <Demo title="Secundario" code="roll-host … border-(--gris)">
              <button type="button" className={btn.secondary}>
                <RollText text="Sobre mí" />
              </button>
              <button type="button" className={btn.secondary} disabled>
                <RollText text="Deshabilitado" />
              </button>
              <a
                href="#botones"
                className={`${btn.secondary} inline-flex items-center gap-2`}
              >
                <RollText text="Ver UI Kit completo" />
                <span aria-hidden="true">↗</span>
              </a>
            </Demo>
            <Demo title="Primario de marca" code="btn-brand">
              <a
                href="#botones"
                className="btn-brand roll-host txt px-4 py-2 focus-ring"
              >
                <RollText text="Conocé más sobre mí" />
              </a>
            </Demo>
            <Demo title="Enlace con ícono" code="roll-host … <ChevronIcon />">
              <Link
                href={localize("/")}
                className="roll-host txt flex items-center gap-1 text-(--gris) transition-colors duration-300 sm:hover:text-(--negro) focus-ring rounded"
              >
                <ChevronIcon direction="left" />
                <RollText text="Volver a proyectos" />
              </Link>
            </Demo>
            <Demo title="Botones de ícono" code="<IconButton label active />">
              <IconButton label="Anterior">
                <ChevronIcon direction="left" />
              </IconButton>
              <IconButton label="Siguiente" active>
                <ChevronIcon direction="right" />
              </IconButton>
              <IconButton label="Cerrar">
                <CloseIcon />
              </IconButton>
              <IconButton label="Deshabilitado" disabled>
                <ChevronIcon direction="left" />
              </IconButton>
              <ThemeSwitcher />
              <LanguageSwitcher />
            </Demo>
            <Demo title="Redes" code="<SocialLinks />">
              <SocialLinks />
            </Demo>
          </Section>

          {/* ───────────── CHIPS ───────────── */}
          <Section
            id="chips"
            title="Chips y badges"
            intro="Pastillas compactas para filtros, opciones y metadatos."
          >
            <Demo title="FilterChip" code="<FilterChip label active />">
              {["UX/UI", "Branding", "SEO"].map((label) => (
                <FilterChip
                  key={label}
                  label={label}
                  active={chip === label}
                  onClick={() => setChip(chip === label ? "" : label)}
                />
              ))}
            </Demo>
            <Demo
              title="Chips unidos"
              code="joinLeft / joinRight"
              className="gap-0"
            >
              <FilterChip
                label="Uno"
                active={chip === "Uno"}
                joinRight
                onClick={() => setChip("Uno")}
              />
              <FilterChip
                label="Dos"
                active={chip === "Dos"}
                joinLeft
                joinRight
                onClick={() => setChip("Dos")}
              />
              <FilterChip
                label="Tres"
                active={chip === "Tres"}
                joinLeft
                onClick={() => setChip("Tres")}
              />
            </Demo>
            <Demo title="Chip de opción (radio)" code="choiceChipClass + peer">
              <div role="radiogroup" className="flex flex-wrap gap-2">
                {BUDGETS.map((b) => (
                  <label key={b} className="cursor-pointer">
                    <input
                      type="radio"
                      name="kit-budget"
                      value={b}
                      checked={budget === b}
                      onChange={() => setBudget(b)}
                      className="peer sr-only"
                    />
                    <span className={choiceChipClass}>
                      <RollText text={b} />
                    </span>
                  </label>
                ))}
              </div>
            </Demo>
            <Demo title="Badge" code="rounded-full border text-xs">
              <span className="txt rounded-full border border-(--gris) px-2 py-0.5 text-xs font-semibold tracking-wide">
                UI Kit
              </span>
              <span className="txt rounded-full border border-(--gris) px-2 py-0.5 text-xs font-semibold tracking-wide">
                PDF
              </span>
              <span className="txt text-[.85em] text-(--gris)">
                UX/UI · Branding · SEO
              </span>
            </Demo>
          </Section>

          {/* ───────────── FORMULARIOS ───────────── */}
          <Section
            id="formularios"
            title="Formularios"
            intro="Validación propia (noValidate): al fallar, el label vibra y se pone rojo 3 s sin mover el layout. Mismas reglas en front y back (app/lib/contact.js)."
          >
            <Demo title="Campo de texto" code="fieldClass" className="block">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="txt flex flex-col gap-1">
                  <span className="inline-block self-start">Reposo</span>
                  <input
                    className={fieldClass}
                    placeholder="Nombre y apellido"
                  />
                </label>
                <label className="txt flex flex-col gap-1">
                  <span className="inline-block self-start">
                    Enfocado / hover
                  </span>
                  <input
                    className={`${fieldClass} border-(--negro)`}
                    defaultValue="Julián Lipari"
                  />
                </label>
                <label className="txt flex flex-col gap-1">
                  <span
                    key={shake}
                    className={`inline-block self-start text-(--error) ${
                      shake ? "animate-label-shake" : ""
                    }`}
                  >
                    Error (label rojo + vibración)
                  </span>
                  <input className={fieldClass} defaultValue="mail-invalido" />
                </label>
                <div className="flex items-end">
                  <button
                    type="button"
                    className={btn.secondary}
                    onClick={() => setShake((s) => s + 1)}
                  >
                    <RollText text="Reproducir vibración" />
                  </button>
                </div>
              </div>
            </Demo>
            <Demo
              title="Área de texto con contador"
              code={`mínimo ${MIN_DESCRIPTION} caracteres`}
              className="block"
            >
              <label className="txt flex flex-col gap-1">
                <span className="flex items-baseline justify-between gap-3">
                  <span className="inline-block">Descripción del proyecto</span>
                  <span
                    className={`txt text-sm ${
                      descOk ? "text-(--success)" : "text-(--gris)"
                    }`}
                  >
                    <span
                      className={descOk ? "text-(--success)" : "text-(--error)"}
                    >
                      {desc.length}
                    </span>
                    /{MIN_DESCRIPTION}
                  </span>
                </span>
                <textarea
                  rows={4}
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  className={`${fieldClass} resize-y`}
                  placeholder="Escribí para ver el contador…"
                />
              </label>
            </Demo>
            <Demo
              title="Mensajes de estado"
              code='role="status" aria-live="polite"'
            >
              <p className="txt flex items-center gap-1.5 text-sm text-(--success)">
                <CheckIcon />
                ¡Mensaje enviado! Te respondo pronto.
              </p>
              <p className="txt text-sm text-(--error)">
                No se pudo enviar. Probá de nuevo.
              </p>
              <button
                type="button"
                className={btn.primary}
                onClick={() => setConfetti((n) => n + 1)}
              >
                <RollText text="Lanzar confeti" />
              </button>
            </Demo>
            <Demo
              title="Copiar al portapapeles"
              code="<EmailCopy />"
              className="block"
            >
              <EmailCopy email="julianlipari1@gmail.com" />
            </Demo>
          </Section>

          {/* ───────────── CARDS ───────────── */}
          <Section
            id="cards"
            title="Cards"
            intro="Bordes de 1px en --gris que pasan a --negro en hover (desde sm). Las imágenes se recortan con overflow-hidden de la card."
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Demo
                title="ProjectCard"
                code="<ProjectCard />"
                className="block"
              >
                <ProjectCard
                  slug="cineclub-butaca"
                  title="Cineclub Butaca"
                  tags={["UX/UI", "Branding", "SEO"]}
                  image="/projects/butaca/hero.webp"
                />
              </Demo>
              <Demo title="UiKitCard" code="<UiKitCard />" className="block">
                <UiKitCard
                  title="Botones"
                  image="/projects/barrial/hero.webp"
                  href="#botones"
                />
              </Demo>
            </div>
            <Demo
              title="Card genérica"
              code="rounded-2xl border"
              className="block"
            >
              <div className="txt flex flex-col gap-1 rounded-2xl border border-(--gris) bg-(--surface) p-4 transition-colors duration-300 sm:hover:border-(--negro)">
                <h4 className="titulo text-lg">Título</h4>
                <p className="text-(--gris)">Descripción breve de la card.</p>
              </div>
            </Demo>
            <Demo title="Herramientas" code="<TechStack />" className="block">
              <TechStack />
            </Demo>
          </Section>

          {/* ───────────── ÍCONOS ───────────── */}
          <Section
            id="iconos"
            title="Íconos"
            intro="SVG inline con currentColor y trazo redondeado; heredan el color del texto."
          >
            <ul className="grid list-none grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {ICONS.map(([name, icon]) => (
                <li
                  key={name}
                  className="txt flex flex-col items-center gap-2 rounded-2xl border border-(--gris) p-4 text-[.85em]"
                >
                  <span className="flex h-8 items-center">{icon}</span>
                  <code>{name}</code>
                </li>
              ))}
            </ul>
            <Demo title="Copiar ↔ check" code="<CopyToggleIcon copied />">
              <button
                type="button"
                onClick={() => setCopied((c) => !c)}
                aria-label="Alternar ícono de copiar"
                className="group flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-(--gris) focus-ring"
              >
                <CopyToggleIcon copied={copied} />
              </button>
              <span className="txt text-[.85em] text-(--gris)">
                {copied ? "copied=true" : "copied=false"}
              </span>
            </Demo>
          </Section>

          {/* ───────────── NAVEGACIÓN ───────────── */}
          <Section
            id="navegacion"
            title="Navegación"
            intro="Controles para moverse entre secciones y proyectos."
          >
            <Demo title="Flechas de carrusel" code="<CarouselArrows />">
              <CarouselArrows canPrev canNext />
              <CarouselArrows canPrev={false} canNext />
            </Demo>
            <Demo title="Paginador (móvil)" code="activo w-6 / h-6 · inactivo w-3 / h-3">
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="h-1 w-6 rounded-full bg-(--negro)" />
                <span className="h-1 w-3 rounded-full bg-(--gris)" />
                <span className="h-1 w-3 rounded-full bg-(--gris)" />
              </div>
              <div className="flex flex-col gap-2" aria-hidden="true">
                <span className="h-6 w-1 rounded-full bg-(--negro)" />
                <span className="h-3 w-1 rounded-full bg-(--gris)" />
                <span className="h-3 w-1 rounded-full bg-(--gris)" />
              </div>
            </Demo>
            <Demo
              title="Subnavegación de proyecto"
              code="activo --negro · resto --gris"
              className="block"
            >
              <ul className="flex flex-col gap-1">
                {["Descripción", "Branding", "Prototipado"].map((l, i) => (
                  <li key={l}>
                    <a
                      href="#navegacion"
                      className={`roll-host txt block py-1 transition-colors duration-300 ${
                        i === 0
                          ? "text-(--negro)"
                          : "text-(--gris) sm:hover:text-(--negro)"
                      }`}
                    >
                      <RollText text={l} />
                    </a>
                  </li>
                ))}
              </ul>
            </Demo>
          </Section>

          {/* ───────────── FEEDBACK ───────────── */}
          <Section
            id="feedback"
            title="Feedback y overlays"
            intro="Tooltips, colapsables y confeti."
          >
            <Demo title="Tooltip" code="<Tooltip label />">
              <Tooltip label="Soy un tooltip">
                <button type="button" className={btn.secondary}>
                  <RollText text="Pasá el mouse" />
                </button>
              </Tooltip>
              <span className="txt text-[.85em] text-(--gris)">
                También aparece con foco de teclado.
              </span>
            </Demo>
            <Demo title="Collapse" code="<Collapse open />" className="block">
              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpen((o) => !o)}
                  className={`${btn.secondary} w-fit`}
                >
                  <RollText text={open ? "Ocultar" : "Mostrar"} />
                </button>
                <Collapse open={open}>
                  <p className="txt">
                    El contenido anima su altura de 0 al tamaño real y queda
                    inert cuando está cerrado.
                  </p>
                </Collapse>
              </div>
            </Demo>
            <Demo title="Confeti" code="<Confetti fire />">
              <button
                type="button"
                className={btn.primary}
                onClick={() => setConfetti((n) => n + 1)}
              >
                <RollText text="Celebrar" />
              </button>
            </Demo>
          </Section>

          {/* ───────────── ANIMACIONES ───────────── */}
          <Section
            id="animaciones"
            title="Animaciones"
            intro="Todas respetan prefers-reduced-motion. Duración 300 ms ease-out para color/borde; 500 ms con cubic-bezier(0.22, 1, 0.36, 1) para movimiento."
          >
            <Demo title="RollText (hover)" code="roll-host + <RollText />">
              <button type="button" className={btn.secondary}>
                <RollText text="Efecto tragamonedas" />
              </button>
            </Demo>
            <Demo
              title="TransitionText (cambio de texto)"
              code="<TransitionText />"
            >
              <button
                type="button"
                className={btn.secondary}
                onClick={() => setWord((w) => (w + 1) % words.length)}
              >
                <RollText text="Cambiar texto" />
              </button>
              <TransitionText
                as="span"
                className="titulo text-2xl"
                text={words[word]}
                charDelay={30}
              />
            </Demo>
            <Demo title="RotatingWords" code="<RotatingWords />">
              <p className="titulo text-2xl">
                Diseño con foco en <RotatingWords className="text-(--azul)" />
              </p>
            </Demo>
            <Demo title="Vibración de label" code=".animate-label-shake">
              <button
                type="button"
                className={btn.secondary}
                onClick={() => setShake((s) => s + 1)}
              >
                <RollText text="Reproducir" />
              </button>
              <span
                key={shake}
                className={`txt inline-block text-(--error) ${
                  shake ? "animate-label-shake" : ""
                }`}
              >
                Mail de contacto
              </span>
            </Demo>
            <ul className="txt flex list-none flex-col gap-1 text-[.9em]">
              <li>
                <code>.animate-char-sweep</code> — carácter entra con blur +
                subida (TransitionText).
              </li>
              <li>
                <code>.animate-page-enter</code> — fade + subida de 1rem al
                cambiar de ruta.
              </li>
              <li>
                <code>.animate-label-shake</code> — vibración horizontal lenta
                (1,2 s × 2).
              </li>
              <li>
                <code>.roll-host</code> / <code>.roll-char</code> — rodillo por
                carácter con retardo escalonado.
              </li>
            </ul>
          </Section>

          {/* ───────────── CARGA Y SKELETON ───────────── */}
          <Section
            id="carga"
            title="Carga y skeleton"
            intro="Estados de carga solo con CSS: una base gris con una banda gris más oscura que la cruza. Sin JavaScript de animación; se desactiva con prefers-reduced-motion."
          >
            <Demo title="Bloque" code="<Skeleton className='h-4 w-2/3' />">
              <div className="flex w-full flex-col gap-3">
                <Skeleton className="h-8 w-2/3" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
              </div>
            </Demo>
            <Demo title="Imagen cargando" code=".img-skel">
              <div className="img-skel aspect-video w-full max-w-sm rounded-2xl" />
            </Demo>
            <Demo
              title="Layout universal"
              code='<SkeletonLayout preset="page" />'
              className="block"
            >
              <SkeletonLayout preset="page" />
            </Demo>
            <p className="txt text-(--gris)">
              Presets: <code>home</code>, <code>project</code> y <code>page</code>.
              Bloques disponibles: <code>title</code>, <code>text:n</code>,{" "}
              <code>image</code>, <code>chips</code>, <code>cards:n</code> y{" "}
              <code>tags</code>. Las imágenes usan <code>.img-skel</code> hasta
              que cargan (<code>lib/skel.js</code>).
            </p>
          </Section>

          {/* ───────────── ACCESIBILIDAD ───────────── */}
          <Section
            id="accesibilidad"
            title="Accesibilidad"
            intro="Reglas que aplican a todos los componentes."
          >
            <ul className="txt flex list-none flex-col gap-2">
              <li>
                <strong className="font-semibold">Foco:</strong> todo control
                interactivo lleva <code>.focus-ring</code> (2px de separación +
                2px <code>--negro</code>).
              </li>
              <li>
                <strong className="font-semibold">Hover:</strong> solo desde{" "}
                <code>sm</code> con <code>(hover: hover)</code> para no dejar
                estados pegados en táctil.
              </li>
              <li>
                <strong className="font-semibold">Movimiento:</strong> las
                animaciones se desactivan con{" "}
                <code>prefers-reduced-motion</code>.
              </li>
              <li>
                <strong className="font-semibold">Texto animado:</strong>{" "}
                RollText y TransitionText exponen el texto completo a lectores
                de pantalla; los caracteres animados van en{" "}
                <code>aria-hidden</code>.
              </li>
              <li>
                <strong className="font-semibold">Formularios:</strong> labels
                asociados, estados con <code>role=&quot;status&quot;</code> y
                honeypot oculto a tecnologías asistivas.
              </li>
              <li>
                <strong className="font-semibold">Contraste:</strong>{" "}
                <code>--gris</code> es decorativo/secundario; el texto principal
                usa <code>--negro</code>.
              </li>
            </ul>
          </Section>

          {/* ───────────── ÍNDICE DE COMPONENTES ───────────── */}
          <Section
            id="componentes"
            title="Índice de componentes"
            intro="Vista rápida de todos los componentes del sitio, su propósito y su nota de accesibilidad. El detalle de props está en COMPONENTS.md."
          >
            <div className="overflow-x-auto rounded-2xl border border-(--gris)">
              <table className="txt w-full min-w-[40rem] text-left">
                <thead className="bg-(--surface-muted)">
                  <tr>
                    <th className="p-3 font-semibold">Componente</th>
                    <th className="p-3 font-semibold">Nivel</th>
                    <th className="p-3 font-semibold">Para qué</th>
                    <th className="p-3 font-semibold">Accesibilidad / notas</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPONENT_INDEX.map(([name, level, purpose, a11y]) => (
                    <tr key={name} className="border-t border-(--gris) align-top">
                      <td className="p-3 font-semibold">{name}</td>
                      <td className="p-3 text-(--gris)">{level}</td>
                      <td className="p-3">{purpose}</td>
                      <td className="p-3 text-(--gris)">{a11y}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          {/* ───────────── VERSIONES ───────────── */}
          <Section
            id="versiones"
            title="Versiones"
            intro="Historial del sistema de diseño. El historial completo del proyecto está en CHANGELOG.md."
          >
            <ol className="flex list-none flex-col gap-4">
              {CHANGELOG.map(({ version, date, notes }) => (
                <li
                  key={version}
                  className="flex flex-col gap-2 rounded-2xl border border-(--gris) p-4"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="titulo text-xl">v{version}</span>
                    <span className="txt text-(--gris)">{date}</span>
                  </div>
                  <ul className="txt flex flex-col gap-1">
                    {notes.map((n) => (
                      <li key={n} className="flex gap-2">
                        <span aria-hidden="true" className="text-(--gris)">
                          •
                        </span>
                        {n}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </Section>
        </div>
      </div>
    </div>
  );
}
