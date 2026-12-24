// The one place to edit the projects. The workshop scene and both lists are drawn from it.

export interface Picture {
  src: string;
  w: number;
  h: number;
}

/** Code is public: told in full. */
export interface OpenProject {
  id: string;
  title: string;
  about: string;
  tools: string[];
  picture: Picture;
  alt: string;
  /** Pixel art: scale it without smoothing. */
  pixels?: boolean;
  live?: string;
  code: { label: string; href: string }[];
}

/**
 * Code is private. This repository is public, so only write what may be public:
 * what it is, how the parts fit together in plain words, tools, status and a safe
 * picture. No methods, part numbers, figures, story or real designs, and no link
 * to the private repository.
 */
export interface PrivateProject {
  id: string;
  title: string;
  kind: string;
  status: string;
  about: string;
  how: string;
  flow: string[];
  tools: string;
  picture: Picture;
  /** Says why the picture is not the project itself. */
  note?: string;
  live?: string;
  /** Ids of the projects it works with. */
  worksWith: string[];
}

export const openProjects: OpenProject[] = [
  {
    id: "workbench",
    title: "Workbench",
    about: "A free electronics course in English and Spanish. Every idea comes with a control you can move and a result you see or hear at once, on the way from Ohm's law to designing your own board. The first lessons are out.",
    tools: ["Angular", "TypeScript", "SVG"],
    picture: { src: "/img/workbench.webp", w: 1280, h: 800 },
    alt: "Workbench home page: every idea comes with a control you can move",
    live: "https://electronics.paisbru.com",
    code: [{ label: "Code", href: "https://github.com/andresfelta95/workbench-electronics" }],
  },
  {
    id: "maketabs",
    title: "MakeTabs",
    about: "Guitar tabs for any song. It separates the guitar from the recording, writes down what it plays, and a pixel guitarist plays along with the tab.",
    tools: ["React", "FastAPI", "Demucs", "PostgreSQL"],
    picture: { src: "/img/tabs.webp", w: 1280, h: 800 },
    alt: "MakeTabs home page: a guitarist in a brick rehearsal room",
    live: "https://tabs.paisbru.com",
    code: [{ label: "Code", href: "https://github.com/andresfelta95/MakeTabs" }],
  },
  {
    id: "amd",
    title: "AMD Price Tracker",
    about: "Follows Canadian prices for AMD processors, graphics cards and motherboards. It keeps the full history and sends an alert by email or Telegram when a part drops below your price.",
    tools: ["Next.js", "TypeScript", "PostgreSQL"],
    picture: { src: "/img/amd.webp", w: 1280, h: 800 },
    alt: "The tracker's list of processors with Canadian prices",
    live: "https://amd.paisbru.com",
    code: [{ label: "Code", href: "https://github.com/andresfelta95/amd-price-tracker" }],
  },
  {
    id: "dartboard",
    title: "Interactive Dartboard",
    about: "A real dartboard that keeps score. Ultrasonic sensors on an ESP32 work out where each dart landed, and a phone app shows the game as it's played.",
    tools: ["ESP32", "MicroPython", "React Native"],
    picture: { src: "/img/b-darts.png", w: 640, h: 400 },
    alt: "The dartboard from the workshop picture, in a ring of pink light",
    pixels: true,
    code: [{ label: "Firmware", href: "https://github.com/andresfelta95/Point-Detector" }, { label: "Phone app", href: "https://github.com/andresfelta95/InteractiveDartBoard_MobileApp" }],
  },
  {
    id: "nanny",
    title: "ComputerUseNanny and chip drivers",
    about: "My own small board that notices when you sit at the desk and shows your screen time with lights and a tiny display. The drivers under it are written from the datasheets.",
    tools: ["ATmega328P", "C", "PCB design", "I²C"],
    picture: { src: "/img/b-board.png", w: 640, h: 400 },
    alt: "The circuit board from the workshop picture under the robot arm",
    pixels: true,
    code: [{ label: "Board", href: "https://github.com/andresfelta95/ComputerUseNanny" }, { label: "Chip drivers", href: "https://github.com/andresfelta95/ATmega328pDemos" }, { label: "ESP32 tests", href: "https://github.com/andresfelta95/ESP32_MicroPython_Demos" }],
  },
  {
    id: "server",
    title: "Home server",
    about: "One machine that runs all of my sites around the clock, with no open ports, a login in front of anything private, monitoring and nightly backups.",
    tools: ["Docker", "nginx", "PostgreSQL", "Cloudflare Tunnel"],
    picture: { src: "/img/b-server.png", w: 640, h: 400 },
    alt: "The server from the workshop picture with its cyan light bars",
    pixels: true,
    code: [{ label: "This site's code", href: "https://github.com/andresfelta95/portfolio" }],
  },
];

export const privateProjects: PrivateProject[] = [
  {
    id: "console",
    title: "Handheld console",
    kind: "Hardware",
    status: "In progress",
    about: "A portable game console I'm designing from scratch: the circuit board, the firmware and the case.",
    how: "The board, the firmware and the case are built side by side. One shared document says how they must meet, so a change in one never surprises the others.",
    flow: ["Circuit board", "Firmware", "Linux", "Printed case"],
    tools: "KiCad, SolidWorks, C, Python, Linux",
    picture: { src: "/img/p-console.png", w: 960, h: 480 },
    note: "Stand-in from my bench",
    worksWith: [],
  },
  {
    id: "returnpath",
    title: "Return Path",
    kind: "Game",
    status: "In development",
    about: "A survival and crafting game where you learn electronics by building things that work.",
    how: "A circuit simulator runs under the game world, so what you build behaves like the real thing. The art comes out of my own drawing tool.",
    flow: ["What you build", "Circuit simulator", "Game world"],
    tools: "Godot 4, GDScript, C++, Python",
    picture: { src: "/img/p-returnpath.png", w: 960, h: 480 },
    note: "Blurred on purpose",
    worksWith: ["retro"],
  },
  {
    id: "8bitify",
    title: "8bitify",
    kind: "Web app",
    status: "Live",
    about: "Turns a song into an 8-bit version with a part for each instrument, and an editor to change it by hand.",
    how: "The heavy listening happens on a graphics card at home. The browser gets only the notes, makes the sound itself and moves the band on stage in time.",
    flow: ["Song", "Notes per instrument", "Editor", "Band on stage"],
    tools: "React, TypeScript, FastAPI, PyTorch, PostgreSQL",
    picture: { src: "/img/8bitify.webp", w: 960, h: 600 },
    live: "https://8bitify.paisbru.com",
    worksWith: ["pixelkit", "maketabs"],
  },
  {
    id: "fifa",
    title: "FIFA Tracker",
    kind: "Web app",
    status: "Live",
    about: "Keeps track of a 2026 World Cup sticker album: what you have, what's missing and what you can swap.",
    how: "Each person's album is saved in their account. The tournament's results come from outside sources and sit next to the album.",
    flow: ["Your album", "Account", "Swaps and results"],
    tools: "React, TypeScript, Express, PostgreSQL",
    picture: { src: "/img/b-ball.png", w: 640, h: 400 },
    live: "https://fifa.paisbru.com",
    worksWith: ["server"],
  },
  {
    id: "retro",
    title: "Retro Creator",
    kind: "Desktop app",
    status: "In development",
    about: "A desktop helper for pixel artists. It plans palettes, poses and tiles, and reviews your sprites.",
    how: "It sits between an idea and the drawing program. AI models help with the planning and the drafts, and the result opens in the art editor or the game engine.",
    flow: ["Idea", "Plan and drafts", "Art editor", "Game engine"],
    tools: "Electron, React, TypeScript, Claude API, ComfyUI",
    picture: { src: "/img/b-crt.png", w: 640, h: 400 },
    worksWith: ["returnpath", "boulevard"],
  },
  {
    id: "boulevard",
    title: "Boulevard of Broken Pixels",
    kind: "Game",
    status: "Playable prototype",
    about: "A side-scrolling beat-'em-up with a punk-rock spirit, where each level is built around a song.",
    how: "Two of my other projects feed it: the art goes through Retro Creator and the music began as notes from MakeTabs. The game plays those notes with its own synth.",
    flow: ["Art and notes", "Game engine", "Built-in synth"],
    tools: "Godot 4, GDScript",
    picture: { src: "/img/b-sign.png", w: 640, h: 400 },
    worksWith: ["retro", "maketabs"],
  },
  {
    id: "libro",
    title: "Libro",
    kind: "Web app",
    status: "In use, for my home only",
    about: "A budget book for one home. It shows where the money goes and helps plan ahead.",
    how: "Statements go in, get sorted, and feed the plan. It holds real money data, so it stays on my own server behind a login and is never open to the public.",
    flow: ["Statements", "Sorted spending", "Plan"],
    tools: "Next.js, TypeScript, PostgreSQL",
    picture: { src: "/img/b-vault.png", w: 640, h: 400 },
    worksWith: ["server"],
  },
  {
    id: "grove",
    title: "Grove Guide",
    kind: "Web app",
    status: "Early development",
    about: "A guide to the local businesses of Spruce Grove, with photos and short profiles.",
    how: "The website reads everything through one interface, so a phone app can use the same data later without starting over.",
    flow: ["Directory", "One interface", "Website", "Phone app, later"],
    tools: "Next.js, TypeScript, PostgreSQL, Drizzle",
    picture: { src: "/img/b-map.png", w: 640, h: 400 },
    worksWith: ["server"],
  },
  {
    id: "pixelkit",
    title: "pixelkit",
    kind: "Art library",
    status: "In use",
    about: "My own library of pixel art, animated scenes and buttons, so my apps share one style.",
    how: "Characters and objects are built in 3D, lit, and turned into pixels. Each app takes a fixed version, so an update never changes an app by surprise.",
    flow: ["3D models", "Pixel art", "Library", "Apps"],
    tools: "TypeScript, React, C++",
    picture: { src: "/img/b-scope.png", w: 640, h: 400 },
    worksWith: ["8bitify", "maketabs"],
  },
  {
    id: "scraper",
    title: "Price scraper",
    kind: "Service",
    status: "In use",
    about: "The quiet half of the AMD Price Tracker: it looks up what a part costs in Canadian shops today.",
    how: "The tracker asks for one product at a time. The scraper looks it up, checks that it's the right one and sends back a price for the history and the alerts.",
    flow: ["Tracker asks", "Shops checked", "Price back", "History and alerts"],
    tools: "Node.js, Playwright, Claude API, Docker",
    picture: { src: "/img/b-server.png", w: 640, h: 400 },
    worksWith: ["amd", "server"],
  },
];

export const years: [string, string][] = [
  ["2026", "Docker and Java practice, then most of the projects on this page."],
  ["2023", "The dartboard, ComputerUseNanny and the chip drivers. First apps in React Native, and a first look at C++."],
  ["2022", "Web first: React, Vue, Angular and Next.js. At NAIT: C#, PHP and embedded C."],
];

/** Name and description of any project, open or private. */
export function project(id: string): { title: string; about: string } {
  const found = openProjects.find((p) => p.id === id) ?? privateProjects.find((p) => p.id === id);
  if (!found) throw new Error(`No project with the id "${id}"`);
  return found;
}
