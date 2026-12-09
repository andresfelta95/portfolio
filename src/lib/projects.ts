export type ProjectCategory = "hardware" | "mobile" | "web" | "infra" | "desktop" | "game";

export interface Project {
  id: string;
  title: string;
  description: string;
  categories: ProjectCategory[];
  featured: boolean;
  tech: string[];
  github?: string;
  githubAlt?: string;
  live?: string;
  /** Optional preview image (relative path under /public). */
  image?: string;
  /** Optional status label — useful for in-progress work. */
  status?: "live" | "in-dev" | "pre-production";
  /** Shown instead of a link when the app is deliberately not public. */
  privateNote?: string;
  /** Older coursework: listed compactly under the grid instead of as a card. */
  earlier?: boolean;
}

export const projects: Project[] = [
  {
    id: "dartboard",
    title: "Interactive Dartboard System",
    description:
      "End-to-end system bridging hardware and software. ESP32 with ultrasonic sensors and a multiplexer detect where darts land, push scores to a database in real time, and a React Native app displays live game state.",
    categories: ["hardware", "mobile"],
    featured: true,
    tech: ["ESP32", "Python", "MicroPython", "Ultrasonic Sensors", "Multiplexer", "React Native", "JavaScript"],
    github: "https://github.com/andresfelta95/Point-Detector",
    githubAlt: "https://github.com/andresfelta95/InteractiveDartBoard_MobileApp",
    status: "live",
  },
  {
    id: "handheld-console",
    title: "Handheld Emulation Console — CM4 Carrier Board",
    description:
      "A landscape handheld for Game Boy, GBA and PS1 built around a custom Raspberry Pi CM4 Lite carrier PCB designed in KiCad 10. An RP2040 co-processor scans the buttons and dual analog sticks and presents a standard USB HID gamepad, so Linux needs no custom driver. Power path is USB-C into a BQ25895 charger feeding two parallel Li-Po cells, each with its own NTC (one read by the charger, one through an ADS1115), a TPS61088-class 5 V boost for the CM4 and a MAX17048 fuel gauge; audio is I²S into a MAX98357A. Board, firmware and the parametric build123d case are three workstreams bound by one interface-control document with owned sections, plus a power budget, bring-up checklist, cost estimate and JLCPCB assembly flow. Runs Batocera on a 4.3\" DSI display.",
    categories: ["hardware"],
    featured: false,
    tech: ["KiCad 10", "Raspberry Pi CM4", "RP2040", "BQ25895", "MAX17048", "I²S Audio", "Device Tree", "build123d", "Batocera"],
    status: "in-dev",
  },
  {
    id: "return-path",
    title: "Return Path — A Game That Teaches Real Electronics",
    description:
      "Top-down survival-crafting game in Godot 4 where you're trapped inside a thrown-away device and climb out by building real circuits: copper traces are roads, capacitors are skyscrapers, and unpowered regions stay dark until you bring them online. Small circuits are simulated with ngspice on a breadboard bench while the world runs on a DC grid, so an LED without a resistor really does pop. Circuits graduate from loose wires to breadboards to PCBs you lay out yourself and craft into gadgets. The vertical slice — mining and crafting, world circuits, the breadboard bench, the layout bench, grounding against Static Mites and a boss called The Short — is built and heading into playtests. Fun first, maths only for those who go looking.",
    categories: ["game", "hardware"],
    featured: false,
    tech: ["Godot 4", "GDScript", "ngspice", "Circuit Simulation", "Pixel Art", "Retro Creator"],
    status: "in-dev",
  },
  {
    id: "workbench",
    title: "Workbench — Interactive Electronics Course",
    description:
      "Free bilingual (EN/ES) electronics course where every concept ships with an instrument you operate and a consequence you see or hear at the same instant. Circuits are drawn as live SVG components rather than images, so values update as you turn a knob and the prose can highlight the exact part it is talking about. Twelve modules from Ohm's law to PCB design; lessons are Markdown compiled into lazy-loaded modules at build time, and the build fails loudly if the two languages disagree about what exists — a half-translated lesson cannot ship. Angular 22 standalone + signals, zoneless, prerendered to static HTML with no backend at all. MIT for the code, CC BY-SA for the course content.",
    categories: ["web", "hardware"],
    featured: false,
    tech: ["Angular 22", "TypeScript", "Signals", "SSG / Prerender", "SVG Schematics", "Markdown Pipeline", "i18n", "nginx", "Docker"],
    live: "https://electronics.paisbru.com",
    status: "live",
  },
  {
    id: "fifa-tracker",
    title: "FIFA Tracker — World Cup 2026 Album & Live Scores",
    description:
      "Web app to track filling the Panini World Cup 2026 sticker album (980 stickers): owned / missing / duplicates, special-colour parallels with rarity, and QR swap-codes compatible with the official app's format (reverse-engineered gzip bitfields). Full accounts — email, Google and Microsoft sign-in, two-factor auth — plus a Community leaderboard with duplicate-swap matching. A live Matches section follows the real tournament: near-real-time scores (openfootball structure + ESPN overlay with graceful fallback), group standings with best-third qualification, a two-sided knockout bracket that advances winners through penalties, and tappable match pages with lineups drawn on a pitch by formation, goal and assist badges, team stats and live play-by-play commentary.",
    categories: ["web", "infra"],
    featured: false,
    tech: ["React", "TypeScript", "Vite", "Tailwind", "Express", "PostgreSQL", "ESPN API", "OAuth 2.0", "TOTP 2FA", "Docker"],
    live: "https://fifa.paisbru.com",
    status: "live",
  },
  {
    id: "maketabs",
    title: "MakeTabs",
    description:
      "Turn any Spotify track into guitar tabs and 16-bit chiptunes. Songsterr-first pipeline pulls official human-transcribed tabs, with an ML fallback (Demucs + basic-pitch) for songs it doesn't have. The chiptune engine quantizes the transcription onto a beat grid and rebuilds it as melody / harmony / bass voices — with opt-in solo and drum channels — played on a Web Audio synth; a dual on-page player A/Bs the in-browser oscillator mix against a FluidSynth backend render. Wrapped in a backstage amp-rig design system with a browsable tab and 16-bit library, filters and personal folders.",
    categories: ["web", "infra"],
    featured: false,
    tech: ["Python", "FastAPI", "React", "TypeScript", "Songsterr API", "FluidSynth", "Demucs", "basic-pitch", "Web Audio API", "PostgreSQL"],
    github: "https://github.com/andresfelta95/MakeTabs",
    live: "https://tabs.paisbru.com",
    status: "live",
  },
  {
    id: "libro",
    title: "Libro — Household Finance & Debt Planner",
    description:
      "Self-hosted spending tracker and debt payoff planner for one household. Imports CSV/OFX/QFX bank statements with per-account column mapping and hash-based dedupe (re-importing overlapping statements never duplicates, and every import can be undone), then auto-categorizes with a rules engine plus an optional Claude pass for the long tail. The core is a pure-TypeScript, unit-tested debt engine: monthly compounding, statement-style minimums, avalanche / snowball / custom orderings, payment rollover and lump sums — the dashboard counts down to the debt-free date. Spending analytics surface trends, merchants and a recurring-charge radar, and route the monthly surplus into the payoff plan. Money is integer cents everywhere. Design language: a modernized cheque register.",
    categories: ["web", "infra"],
    featured: false,
    tech: ["Next.js 14", "TypeScript", "PostgreSQL", "Tailwind", "Anthropic SDK", "Cloudflare Access", "Docker"],
    status: "live",
    privateNote: "private — financial data, behind Cloudflare Access",
  },
  {
    id: "retro-creator",
    title: "Retro Creator",
    description:
      "Desktop companion for LibreSprite / Aseprite that does the thinking work around the drawing. Claude-backed tools design palettes, critique sprites with vision, plan tilesets with 16-tile wang / 47-tile blob autotiling specs, and write frame-by-frame animation briefs. A local ComfyUI pipeline on an AMD GPU (ROCm) handles concept art, key-pose sets and a drag-the-skeleton Pose Editor (OpenPose ControlNet + IPAdapter keep the character's identity), style transfer, Claude-planned in-between frames, trained style LoRAs and seamless tiles; the Pixel Refinery cleans output into crisp, palette-locked pixel art. Exports real .aseprite files with tagged frames, Tiled .tsx and Godot 4 SpriteFrames bundles. It produced every sprite in the beat-'em-up below. The API key never leaves Electron's main process.",
    categories: ["desktop", "infra"],
    featured: false,
    tech: ["Electron", "React", "TypeScript", "Anthropic SDK", "ComfyUI", "SDXL", "ControlNet", "IPAdapter", "LoRA Training", "ROCm", "sharp"],
    github: "https://github.com/andresfelta95/retro-creator",
    status: "in-dev",
  },
  {
    id: "grove-guide",
    title: "Grove Guide",
    description:
      "A curated local guide to the businesses of Spruce Grove and the tri-region: original photography and written profiles on top of a complete directory, with local deals. API-first — every read goes through a versioned data/meta envelope, so the planned Expo app is a client rather than a rewrite. Postgres full-text search with trigram typo tolerance, business pages statically rendered with hourly ISR behind Cloudflare because the whole thing runs on a residential uplink, and a database CHECK constraint that makes it impossible to publish a story without a signed photo release.",
    categories: ["web", "infra"],
    featured: false,
    tech: ["Next.js 15", "React 19", "TypeScript", "Drizzle", "PostgreSQL FTS", "Tailwind v4", "Cloudflare R2", "Docker"],
    status: "in-dev",
  },
  {
    id: "greenday-game",
    title: "Boulevard of Broken Pixels",
    description:
      "Non-commercial 16-bit side-scrolling beat-'em-up in Godot 4 with a punk-rock cast, where every level is a song. Playable prototype: two full levels with enemy waves, pickups, a boss and progress-gated level select, three unlockable band characters, and combo, charge and stage-dive attacks. There are no audio files — the chiptune arrangements come out of MakeTabs as note data and play on a live in-engine synth ported from MakeTabs' browser player, drums included. Every sprite, portrait and background was redrawn in a detail pass through Retro Creator's pipeline. A headless bot and GDScript unit tests keep levels beatable.",
    categories: ["game"],
    featured: false,
    tech: ["Godot 4", "GDScript", "Pixel Art", "Audio Synthesis", "MakeTabs", "Retro Creator", "Headless Testing"],
    github: "https://github.com/andresfelta95/greenday-game",
    image: "/pixel/greenday-stage.jpg",
    status: "in-dev",
  },
  {
    id: "amd-tracker",
    title: "AMD Price Tracker CA",
    description:
      "Tracks Canadian CAD prices on AMD CPUs, GPUs and AM4 / AM5 motherboards across retailers — Newegg and Canada Computers via axios/cheerio, Amazon.ca through a Playwright stealth microservice with a vision fallback for pages the parsers can't read, and exact-model matching rules so similar SKUs never share a price. Full price history in PostgreSQL with interactive charts and GPU AIB variants. User accounts with email verification drive price alerts that actually fire: after every scheduled scrape, the cheapest fresh, in-stock price is checked against each target and delivered by email or Telegram, at most once a day, with failed deliveries retried. Retired parts get a Discontinued badge instead of a stale price. Presented as a silicon telemetry console.",
    categories: ["web", "infra"],
    featured: false,
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Docker", "Playwright", "Web Scraping", "Telegram Bot API", "Resend", "Tailwind CSS"],
    github: "https://github.com/andresfelta95/amd-price-tracker",
    live: "https://amd.paisbru.com",
    status: "live",
  },
  {
    id: "computer-nanny",
    title: "ComputerUseNanny",
    description:
      "Custom PCB built around ATmega328p. A VL53L1X laser distance sensor detects proximity, driving an 8-LED strip and a 128×32 OLED display to give visual feedback about computer usage time.",
    categories: ["hardware"],
    featured: false,
    tech: ["ATmega328p", "C", "PCB Design", "VL53L1X", "OLED Display", "LED Strip"],
    github: "https://github.com/andresfelta95/ComputerUseNanny",
  },
  {
    id: "pokedex",
    title: "MyPokeDex",
    description:
      "Mobile Pokédex app built with React Native. Fetches Pokémon data from PokéAPI and presents it with a clean browsable interface.",
    categories: ["mobile"],
    featured: false,
    tech: ["React Native", "JavaScript", "PokéAPI", "Expo"],
    github: "https://github.com/andresfelta95/MyPokeDex",
    earlier: true,
  },
  {
    id: "shop-admin",
    title: "Shop Admin Dashboard",
    description:
      "Admin dashboard for managing an e-commerce platform. Allows updating product information through a clean Next.js interface.",
    categories: ["web"],
    featured: false,
    tech: ["Next.js", "Tailwind CSS", "JavaScript"],
    github: "https://github.com/andresfelta95/Next-App-Shop-Admin",
    earlier: true,
  },
  {
    id: "server-infra",
    title: "Personal Server Infrastructure",
    description:
      "Full self-hosted stack on WSL2/Docker running 24/7 behind paisbru.com: nginx, PostgreSQL, MongoDB, MySQL, Redis, a Cloudflare Tunnel with no open host ports, Cloudflare Access on anything private, Uptime Kuma monitoring, Portainer and Adminer. Nineteen containers serving this portfolio and its stats sidecar, Workbench, MakeTabs, the AMD tracker, FIFA Tracker and its API, Libro and a Playwright stealth scraper — plus nightly pg_dumpall backups that keep the last good dump when a new one fails. Image generation (ComfyUI) runs on a separate AMD GPU workstation.",
    categories: ["infra"],
    featured: false,
    tech: ["Docker", "Docker Compose", "nginx", "PostgreSQL", "Cloudflare Tunnel", "Cloudflare Access", "Uptime Kuma", "WSL2"],
    github: "https://github.com/andresfelta95",
    status: "live",
  },
];
