// Iconic Spark static site generator.  Run:  node build.mjs
// Edit the data blocks below (games, worlds, videos, clients…) and re-run; pages land in ./docs (the folder GitHub Pages serves)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(ROOT, 'docs'); // GitHub Pages serves the /docs folder
const LEGACY = path.join(ROOT, 'legacy');
// Version tag on the stylesheet and script URLs, so browsers fetch new copies whenever they change
import crypto from 'node:crypto';
const ASSET_V = crypto.createHash('md5').update(fs.readFileSync(path.join(OUT, 'assets/css/style.css'))).update(fs.readFileSync(path.join(OUT, 'assets/js/main.js'))).digest('hex').slice(0, 8);

/* ------------------------------------------------------------------ data */
const SITE = {
  name: 'Iconic Spark',
  url: 'https://www.iconicsparkstudio.com',
  email: 'azamkhan7722445@gmail.com',
  phone: '+923127722445',
  phoneLabel: '+92 312 7722445',
  // Analytics: paste the IDs here and rebuild. Leave empty to keep analytics off.
  googleTag: 'GTM-K9WN8TLG', // Google tag for the 'Iconic Spark Website' Analytics property (account: Iconic Spark)
  ga4: '',        // older-style measurement ID, not used
  clarity: 'zkwrlzvdrq',    // Microsoft Clarity project ID (heatmaps and session recordings)
  googleVerify: '', // Google Search Console verification code (content of the meta tag)
  bingVerify: '',   // Bing Webmaster Tools verification code
  whatsapp: 'https://wa.me/923127722445?text=' + encodeURIComponent('Hi Iconic Spark, I have a project to discuss.'),
  founder: 'Azam Ali',
  location: 'Peshawar, Pakistan',
  youtube: 'https://www.youtube.com/@iconicspark1264/videos',
  drive: 'https://drive.google.com/drive/folders/1Ho9sGQW-hNNtIN4OnQmkOO2Y_hpG7TIW?usp=sharing',
  worlds: 'https://saltysharks.io/', // Salty Sharks Metaverse is a client project: players are sent to the client's site, never to direct build links
  tagline: 'Game Development & Art · VR / AR / MR · Spatial AI',
  desc: 'Iconic Spark is a game art and immersive technology studio building VR, AR, MR, WebXR, PC and mobile experiences, and AI-operable digital twins for enterprise.',
};
const HERO_VIDEO = '8XZPEl67VzA'; // Game Trailer Showreel 2026

const NAV = [
  ['index.html', 'Home'], ['games.html', 'Games'], ['worlds.html', 'Worlds'],
  ['services.html', 'Services'], ['outsourcing.html', 'Outsourcing'], ['showreel.html', 'Showreel'], ['blog.html', 'Blog'], ['about.html', 'About'], ['privacy.html', 'Privacy'], ['contact.html', 'Contact'],
];

const SERVICES = [
  ['Digital Twins', 'Photoreal, animated 4D reconstructions of real environments, machinery and spaces, built to be driven and queried by AI agents.'],
  ['Physical AI & Spatial AI', 'AI-operable simulation layers over captured reality for training, inspection, planning and operations.'],
  ['Enterprise VR Training', 'Procedural, assessed, multi-user training simulations for industry, healthcare and education.'],
  ['WebXR Platforms', 'Browser-native multiplayer worlds that run on headset, desktop and mobile with no install.'],
  ['Multiplayer & Networking', 'Real-time synchronised sessions, voice, avatars and persistence.'],
  ['3D Content Production', 'Environment art, hard-surface and organic modelling, PBR texturing, shaders, VFX and optimisation for mobile-class hardware.'],
  ['3D Games & Apps', 'VR, AR, MR, mobile, console, PC, WebXR and cross-platform titles, from prototype to store release.'],
];
const TICKER = ['Game Development', 'VR / AR / MR', 'Digital Twins', 'Spatial AI', 'WebXR', 'Game Art', 'Multiplayer'];
const STACK = ['Unity (URP / HDRP)', 'Unreal Engine', 'C#', 'WebXR SDK', 'Photon Fusion & PUN2', 'Blender', 'Quixel Mixer',
  'Meta Quest SDK', 'Horizon Store publishing', 'Steam / SteamVR', 'WebGL', 'Self-managed VPS deployment', 'Android & iOS'];
const CLIENTS = ['Ozi', 'Salty Sharks', 'Aptech', 'Brain Fists', 'Genesis Plaza', 'UVRSE™', 'GeniusXR'];
const ENGAGE = [
  ['Fixed-Scope Delivery', 'Defined milestones, agreed deliverables, fixed price. Best for a single experience or module.'],
  ['Dedicated Team', 'A ring-fenced Unity, Unreal or 3D art team working inside your pipeline and sprint cadence.'],
  ['White-Label Subcontracting', 'We deliver under your brand, with your NDA and IP terms. We already do this for agencies in the US, Canada, Australia and the UK.'],
  ['Prototype Sprint', 'A short paid proof-of-concept so you can validate the concept and our quality before committing to full production.'],
];
const OUTSOURCE_ROLES = [
  ['Unity Developers', 'C#, URP / HDRP, mobile, PC, console and XR builds.'],
  ['Unreal Engine Developers', 'Real-time PC and VR production in Unreal Engine.'],
  ['VR / AR / MR Engineers', 'Meta Quest SDK, SteamVR, mixed reality and Horizon Store publishing.'],
  ['WebXR Engineers', 'Browser-native 3D worlds for headset, desktop and mobile, with no install.'],
  ['Multiplayer Engineers', 'Photon Fusion and PUN2: synchronised sessions, voice, avatars, persistence.'],
  ['3D Artists', 'Environment art, hard-surface and organic modelling, PBR texturing.'],
  ['2D Artists & Designers', 'Concept, UI and game design alongside the engineering team.'],
  ['Technical Artists', 'Shaders, VFX and optimisation for mobile-class and standalone VR hardware.'],
  ['Digital Twin & Spatial AI', 'Photoreal 4D reconstructions of real spaces with an AI-operable layer.'],
];
const OUTSOURCE_STEPS = [
  ['Brief & NDA', 'Tell us what you are building. We sign your NDA and agree IP terms before any detail is shared.'],
  ['Scope & Team', 'We reply with a scoped plan, the people who will work on it, and a timeline.'],
  ['Prototype Sprint', 'Optional short paid proof-of-concept, so you can check our quality before committing.'],
  ['Production', 'We work inside your pipeline and sprint cadence. You review private staging builds from a browser at any time.'],
  ['Delivery', 'Source project files and full IP transfer, store submission, then maintenance and SDK updates if you want them.'],
];
const GENERAL_FAQ = [
  ['What does Iconic Spark do?', 'Iconic Spark is a game development, game art and immersive technology studio in Peshawar, Pakistan. It builds games and apps for VR, AR, MR, WebXR, PC and mobile, enterprise VR training, multiplayer systems, 3D art, and photoreal AI-operable digital twins.'],
  ['Who is Iconic Spark a good fit for?', 'Studios, agencies and product companies that need a complete game or immersive experience built, or want senior Unity, Unreal, VR / AR or 3D art capacity added to their own team. It also suits schools, publishers and training providers that need interactive learning or training simulations.'],
  ['Which platforms and engines does Iconic Spark work with?', 'Unity (URP / HDRP) and Unreal Engine, on Meta Quest, Steam and SteamVR, WebXR and WebGL in the browser, Android, iOS and PC. The studio also handles store submission for Meta Horizon Store, Steam, App Store and Google Play.'],
  ['What has Iconic Spark shipped?', 'Titles on the Meta Horizon Store and Steam including Box By Box: Unbox It, Pharaoh’s Vault Escape Room, Mindful Moments, Soccer VR Football, Fire On Fight and Valor, plus ten WebXR worlds built for the Salty Sharks Metaverse and browser-playable releases such as Archimedes.'],
  ['Does Iconic Spark build VR training and digital twins for enterprise?', 'Yes. It builds procedural, assessed, multi-user VR training for industry, healthcare and education, and photoreal 4D digital twins of real environments with a layer that AI agents can query and drive.'],
  ['Can Iconic Spark work as an outsourcing or white-label partner?', 'Yes. It works as a fixed-scope delivery partner, a dedicated team inside your pipeline, or a white-label subcontractor under your brand and NDA, and offers a short paid prototype sprint to test the fit first.'],
  ['How do I contact or hire Iconic Spark?', 'Use the contact page at www.iconicsparkstudio.com/contact, email azamkhan7722445@gmail.com, or call +92 312 7722445. The studio replies with a scoped plan, a team and a timeline.'],
];
const OUTSOURCE_FAQ = [
  ['What can I outsource to Iconic Spark?', 'Full games and apps, or a specific part of one: Unity and Unreal development, VR, AR, MR and WebXR experiences, multiplayer networking, 3D and 2D art, technical art, digital twins and enterprise VR training. You can hand us a whole project or add our people to your own team.'],
  ['Where is the team based, and who do you work with?', 'The studio is in Peshawar, Pakistan. We deliver for clients in the United States, Canada, Australia, the United Kingdom and the Gulf, including as a white-label partner for studios and agencies.'],
  ['Can I hire a dedicated team in Pakistan?', 'Yes. We provide a ring-fenced Unity, Unreal or 3D art team that works inside your pipeline and sprint cadence, as staff augmentation without you hiring in-house.'],
  ['Can you work under our brand and NDA?', 'Yes. White-label subcontracting is one of our main ways of working: we deliver under your brand, with your NDA and IP terms.'],
  ['Who owns the code and the IP?', 'You do. You receive the source project files and full IP transfer on completion.'],
  ['How do we see progress during development?', 'We host private staging builds on our own servers throughout development, so you can review the latest build from a browser at any time.'],
  ['Can we test you before committing to a full project?', 'Yes. A prototype sprint is a short paid proof-of-concept that lets you validate the idea and our quality first.'],
  ['Which engines and platforms do you cover?', 'Unity (URP / HDRP) and Unreal Engine, on Meta Quest, Steam and SteamVR, WebXR and WebGL, Android, iOS and PC. We also handle store submission for Meta Horizon Store, Steam, App Store and Google Play.'],
  ['How do we start?', 'Send a short brief through the contact page, email azamkhan7722445@gmail.com or call +92 312 7722445. We reply with a scoped plan, a team and a timeline.'],
];
const YOU_GET = [
  'Source project files and full IP transfer on completion.',
  'Private staging builds on our VPS throughout development, so you can review at any time from a browser.',
  'Store submission and compliance handling for Meta Horizon Store, Steam, App Store and Google Play.',
  'Post-launch maintenance, versioning and platform-SDK updates.',
];

// img: {yt:'id'} | {steam:'appid'} | null.   cat: published | originals | webxr | education
const GAMES = [
  { t: 'Box By Box – Unbox It (BBX)', cat: 'published originals', tags: ['Meta Horizon Store', 'Quest'], d: 'Photoreal room-organising simulation. Original IP.', img: { yt: 'dwPZFLN05uU' }, video: 'dwPZFLN05uU', links: [['Meta Store', 'https://www.meta.com/experiences/box-by-box-unbox-it-bbx/1320757784447895/']], badge: 'Live' },
  { t: 'Pharaoh’s Vault Escape Room', cat: 'published webxr', tags: ['Meta Horizon Store', 'Quest', 'Web'], d: 'Egyptian tomb escape room with physics puzzle systems. A web version is available through the Salty Sharks Metaverse.', img: { yt: 'EdbD8A8sHjg' }, video: 'EdbD8A8sHjg', links: [['Meta Store', 'https://www.meta.com/experiences/pharaohs-vault-escape-room/1129026526966891/'], ['Play on saltysharks.io', 'https://saltysharks.io/']], badge: 'Live' },
  { t: 'Mindful Moments', cat: 'published', tags: ['Meta Horizon Store', 'Quest'], d: 'Guided mindfulness and relaxation in immersive VR.', img: { yt: 'emMccWc1HO4' }, links: [['Meta Store', 'https://www.meta.com/experiences/mindful-moments/24210209858630331/']], badge: 'Live' },
  { t: 'Soccer VR Football', cat: 'published', tags: ['Steam', 'PC VR'], d: 'VR football training and skills simulation.', img: { steam: '1546140' }, links: [['Steam', 'https://store.steampowered.com/app/1546140/Soccer_VR_Football/']], badge: 'Live' },
  { t: 'Fire On Fight', cat: 'published', tags: ['Steam', 'PC'], d: 'Real-time online multiplayer shooter.', img: { steam: '1092050' }, links: [['Steam', 'https://store.steampowered.com/app/1092050/Fire_On_Fight__Online_Multiplayer_Shooter/']], badge: 'Live' },
  { t: 'Valor', cat: 'published', tags: ['Steam', 'PC'], d: 'PC title delivered with a partner studio team.', img: { steam: '1694310' }, links: [['Steam', 'https://store.steampowered.com/app/1694310/Valor/']], badge: 'Live' },
  { t: 'Card Shop Rivals', cat: 'originals', tags: ['Meta Horizon Store', 'Quest', 'Steam', 'Multiplayer VR'], d: 'Multiplayer VR card shop simulator.', img: { yt: 'Ws9kPkVByIk' }, video: 'Ws9kPkVByIk', links: [['Pre-order on Meta Store', 'https://www.meta.com/experiences/card-shop-rivals/1381779631679043/']], badge: 'Pre-order' },
  { t: 'Appointment: Night Shift Escape', cat: 'originals', tags: ['Meta Horizon Store', 'Quest', 'Steam PC / VR', 'Horror'], d: 'First-person survival horror game.', img: { yt: 'rINUsgDeqqc' }, video: 'rINUsgDeqqc', links: [['Pre-order on Meta Store', 'https://www.meta.com/experiences/appointment-night-shift-escape/1378431812013825/']], badge: 'Pre-order' },
  { t: 'MedVR: AI Medical Training Lab', cat: 'originals education', tags: ['Meta Horizon Store', 'Quest', 'Training', 'AI'], d: 'Immersive medical training lab for Meta Quest with a conversational AI instructor. Practise anatomy, tool handling and procedural steps as often as you need.', img: { yt: 'FVd3r8XrWJs' }, video: 'FVd3r8XrWJs', links: [['Pre-order on Meta Store', 'https://www.meta.com/experiences/medvr-ai-medical-training-lab/1381644995025840/']], badge: 'Pre-order' },
  { t: 'WebXR Football Mindset Experience', cat: 'webxr education', tags: ['Client project', 'WebVR', 'Multiplayer'], d: 'Cross-platform WebVR and desktop multiplayer sports-psychology experience. This build was picked up by Australian national news coverage.', img: { yt: 'gzjs31G0H6Q' }, links: [], badge: 'In the news' },
  { t: 'Archimedes', cat: 'webxr education', tags: ['WebXR', 'Physics', 'Learning'], d: 'Interactive physics and engineering learning experience in the browser.', img: { yt: 'vRUVZNNoI-M' }, video: 'vRUVZNNoI-M', links: [['Play in browser', 'https://saltysharks.itch.io/archimedes']], badge: 'Playable' },
  { t: 'Body Quest', cat: 'education', tags: ['Google Play', 'Anatomy'], d: 'Anatomy learning game on Google Play.', img: { yt: 'cGbS_DRf4Kw' }, video: 'cGbS_DRf4Kw', links: [['Google Play', 'https://play.google.com/store/apps/details?id=com.didactoons.bodyquest.free&hl=en-US']], badge: 'Education' },
];
const FEATURED = ['Box By Box – Unbox It (BBX)', 'Card Shop Rivals', 'Appointment: Night Shift Escape', 'Pharaoh’s Vault Escape Room', 'WebXR Football Mindset Experience', 'MedVR: AI Medical Training Lab'];

const WORLDS = [
  ['Great White Dive Adventure', 'v1.1', 'great-white-dive-adventure', null],
  ['Manta Ray Shoals', 'v2.2', 'manta-ray-shoals', 'jw8XiSy-nPc'],
  ['Platypus Virtual World', 'v1.0', 'platypus-virtual-world', null],
  ['Pyramids of Giza', 'v2.3', 'pyramids-of-giza', null],
  ['Respiratory System', 'v1.1', 'respiratory-system', 'NoglDhAkAYg'],
  ['Rocks & Soil', 'v2.3', 'rocks-soil', null],
  ['Skeleton System', 'v2.1', 'skeleton-system', 'EsTN-Zk-oVM'],
  ['Turtle Beach', 'v1.2', 'turtle-beach', 'FH-aWOnlGak'],
  ['Whale Shark Station', 'v1.0', 'whale-shark-station', 'jeFByoiNYZI'],
  ['Oceans Aquarium', 'v2.1', 'oceans-aquarium', 'PDhEwPwRyiY'],
];

const METAVERSE = [
  ['Metadams', 'Metaverse platform', 'metadams.io', 'https://metadams.io/'],
  ['Dorac', 'Real-time multiplayer platform', 'dorac.app', 'https://dorac.app/'],
  ['Salty Sharks', 'Aquatic WebXR multiplayer metaverse', 'saltysharks.io', 'https://saltysharks.io/'],
  ['Beachverse', 'Persistent social world, in development', 'simmer.io', 'https://simmer.io/@RockPaperSciss/beachverse'],
  ['Proper Six', 'Play-to-earn', 'propersix.casino', 'https://propersix.casino/'],
  ['Cheddar Block', 'Play-to-earn', 'cheddarblock.games', 'https://www.cheddarblock.games/'],
];
const MOBILE = [
  ['Baby Unicorn: Simulator Games', 'iOS simulation title', 'App Store', 'https://apps.apple.com/us/app/baby-unicorn-simulator-games/id1513865126'],
  ['LFG PVP Battleground Shooting', 'Real-time multiplayer shooter', 'Google Play', 'https://play.google.com/store/apps/details?id=com.free.online.battleground.lets.boom.fire.tps.multiplayer.shooter'],
  ['Publisher Catalogue', 'Titles shipped for publishing partners', 'Google Play', 'https://play.google.com/store/apps/dev?id=9133974485850383965'],
  ['1der Sports', 'Sports titles', 'Google Play', 'https://play.google.com/store/apps/developer?id=1der+Sports'],
  ['Mobilaxy Multiplayer Catalogue', 'Multiplayer mobile games', 'Google Play', 'https://play.google.com/store/apps/dev?id=8040906616015301129'],
];

// cat: trailer | vr | education | art | webxr
const VIDEOS = [
  ['8XZPEl67VzA', 'Game Trailer Showreel 2026', 'trailer'],
  ['Ws9kPkVByIk', 'Card Shop Rivals — Official Trailer', 'trailer vr'],
  ['rINUsgDeqqc', 'Appointment — Official Trailer', 'trailer'],
  ['dwPZFLN05uU', 'Box By Box: Unbox It — VR Reveal Trailer', 'trailer vr'],
  ['EdbD8A8sHjg', 'Pharaoh’s Vault Escape Room — Official Trailer', 'trailer vr'],
  ['gzjs31G0H6Q', 'Brains, Boots & Beyond VR — Featured on 7NEWS', 'vr webxr'],
  ['FVd3r8XrWJs', 'MedVR — Medical Training with VR & AI', 'vr education'],
  ['JRZLgO5SqbA', 'Expanding MedVR — Transforming Medical Training', 'vr education'],
  ['RIiGl-CD5O4', 'Robot & Drone Assembly — Multiplayer VR Simulator', 'vr education'],
  ['vRUVZNNoI-M', 'Archimedes — WebXR Virtual World', 'webxr education'],
  ['285magKsAJE', 'SaltySharks Metaverse — VR Education & Marine Conservation', 'webxr education'],
  ['z5PFeacDYHg', 'MMO World Showcase — Top-Zoe Map 2', 'art'],
  ['z2SncAz9c3o', 'VR Jungle Life Exploration with AI-Driven Animals', 'vr'],
  ['oiFKSYlarTg', 'VR Solar System Exploration Experience', 'vr education'],
  ['YGs4bs52jSY', 'Marine Life Exploration & Underwater Swimming VR', 'vr'],
  ['emMccWc1HO4', 'Immersive VR Relaxation App for Meta Quest', 'vr'],
  ['NoglDhAkAYg', 'Respiratory System Learning — Mobile, PC & VR', 'webxr education'],
  ['EsTN-Zk-oVM', 'Human Skeleton Learning System — Mobile, PC & VR', 'webxr education'],
  ['jeFByoiNYZI', 'Whale Shark Station VR', 'webxr education'],
  ['FH-aWOnlGak', 'Turtle Beach Exhibit', 'webxr education'],
  ['PDhEwPwRyiY', 'Oceans of the World Aquarium', 'webxr education'],
  ['jw8XiSy-nPc', 'Manta Ray Shoal Exhibit', 'webxr education'],
  ['kTJUGALDPTA', 'Atlantis Sub Racer VR', 'vr'],
  ['NfTfxjyNr9A', 'Full Horror Game Development for Mobile', 'trailer'],
  ['iLpS_o_MeBE', 'Character Creation Portfolio', 'art'],
  ['zvx9KYJ7S-g', 'Low Poly Unity 3D Environment Design', 'art'],
  ['ZCaox36d2z0', 'Stylized Golf Course Environment', 'art'],
  ['Ntjmm26S_rA', 'Stylized Racing Game Environment', 'art'],
  ['YkqDnrkQTnQ', 'Stylized Environments for Mobile Games', 'art'],
  ['uv-5pcw5I2Y', '3D Product Modelling & Animation Showcase', 'art'],
];

// [slug, page title, group, card title, card description].  Groups: vr | steam | android | ios
const BLOG = [
  { slug: 'outsource-game-development-pakistan', date: '2026-11-28', img: 'RIiGl-CD5O4', tags: ['Outsourcing', 'Guide'],
    title: 'How to Outsource Game Development to Pakistan',
    desc: 'A practical guide to outsourcing game, VR and 3D art work to a studio in Pakistan: what to hand over, how to protect your IP, and how to start small.',
    body: [
      ['p', 'Studios and agencies outsource for a simple reason: the work is there, the senior people are not. Hiring a full Unity or Unreal team in-house takes months. A studio that already ships products can start in days. Pakistan has become a serious option for this, and Iconic Spark works this way for clients in the United States, Canada, Australia, the United Kingdom and the Gulf.'],
      ['h', 'Decide what you are handing over'],
      ['p', 'Outsourcing does not have to mean the whole project. The common shapes are:'],
      ['ul', ['A complete game or experience, from brief to store release.', 'One module of a larger product, such as multiplayer or a VR port.', 'An art pipeline: environments, characters, props, shaders and optimisation.', 'A dedicated team that joins your sprints and works to your backlog.']],
      ['h', 'Protect your IP before you share anything'],
      ['p', 'Sign an NDA first, and agree in writing who owns the output. Our terms are plain: you receive the source project files and full IP transfer on completion, and for white-label work we deliver under your brand with your NDA and IP terms.'],
      ['h', 'Insist on seeing builds, not reports'],
      ['p', 'A weekly status email tells you very little. Ask for something you can run. We host private staging builds on our own servers throughout development, so a client can open the latest version in a browser at any time.'],
      ['h', 'Start with a prototype'],
      ['p', 'If you have not worked with a studio before, do not start with the full budget. A prototype sprint is a short paid proof-of-concept that tests both the idea and the team. If it goes well you continue with confidence; if not, you have lost little.'],
      ['h', 'Check what they have shipped'],
      ['p', 'A portfolio of mock-ups is not the same as live products. Look for store listings and playable links. Ours are public: titles on the Meta Horizon Store and Steam, and ten WebXR worlds running live in the browser.'],
    ] },
  { slug: 'what-is-webxr', date: '2026-11-28', img: 'jeFByoiNYZI', tags: ['WebXR', 'Explainer'],
    title: 'What Is WebXR, and Why "No Install" Matters',
    desc: 'WebXR runs 3D and VR experiences straight from a web link on headsets, desktops and phones. Here is what it is good for and how we use it.',
    body: [
      ['p', 'WebXR is a web standard that lets a browser run immersive 3D content. The same link opens on a VR headset, a laptop and a phone. Nobody visits an app store, and nobody waits for a download.'],
      ['h', 'Why that matters'],
      ['ul', ['Reach: anyone with a link can take part, which suits classrooms, events and sales demos.', 'One build: headset, desktop and mobile users share the same experience.', 'Instant updates: you publish a new version and everyone has it on their next visit.', 'No store review between you and your audience.']],
      ['h', 'What it is good for'],
      ['p', 'WebXR fits education, training, virtual exhibits, product showcases and multiplayer social spaces. It is less suited to the heaviest high-fidelity games, where a native build still has the edge.'],
      ['h', 'How we use it'],
      ['p', 'Iconic Spark runs a production platform of ten browser-native 3D worlds, covering marine life, human anatomy, earth science and ancient Egypt. They are hosted on our own virtual private servers, versioned and maintained as live products. Because we host them ourselves, clients get dedicated infrastructure, private staging environments and control over where their data lives.'],
      ['p', 'We also publish browser-playable releases such as Archimedes, so people can try them with no headset at all.'],
    ] },
  { slug: 'ai-operable-digital-twins', date: '2026-11-28', img: 'FVd3r8XrWJs', tags: ['Digital Twins', 'Spatial AI'],
    title: 'Digital Twins You Can Talk To: The AI Layer on Captured Reality',
    desc: 'A digital twin is a photoreal 3D copy of a real place or machine. Adding an AI-operable layer lets people and agents query and command it in plain language.',
    body: [
      ['p', 'A digital twin is a faithful 3D copy of something real: a building, a plant room, a machine, a site. Most twins stop at being something you can look at. The interesting step is making them something you can operate.'],
      ['h', 'From captured reality to a working model'],
      ['p', 'We start from captured reality: scans, photogrammetry and 3D scenes. From that we build photoreal reconstructions, and where it matters we make them animated, or 4D, so that moving parts and processes are represented as well as surfaces.'],
      ['h', 'The AI layer'],
      ['p', 'On top of the reconstruction sits a simulation layer that AI agents can drive. Instead of clicking through menus, you ask the twin a question or give it an instruction in natural language. This is what people mean by Physical AI and Spatial AI: AI that understands and acts within a model of the physical world.'],
      ['h', 'Where it is useful'],
      ['ul', ['Training: staff practise procedures in a copy of their real workplace.', 'Inspection: review a site remotely and query what you are looking at.', 'Planning: test a change in the twin before making it in the real space.', 'Operations: give teams and agents a shared, current picture of a facility.']],
      ['p', 'We deliver these to headset, desktop and browser, using the same real-time engines and WebXR platform that run our games and virtual worlds.'],
    ] },
  { slug: 'dedicated-team-vs-fixed-scope', date: '2026-11-28', img: 'zvx9KYJ7S-g', tags: ['Outsourcing', 'Guide'],
    title: 'Dedicated Team or Fixed Scope? Choosing How to Work With a Studio',
    desc: 'Four ways to engage an outsourcing studio, and how to tell which one fits your project: fixed scope, dedicated team, white-label and prototype sprint.',
    body: [
      ['p', 'The way you hire a studio matters as much as which studio you hire. Pick the wrong model and a good team will still feel like a bad fit. These are the four we offer, and when each one makes sense.'],
      ['h', 'Fixed-scope delivery'],
      ['p', 'Defined milestones, agreed deliverables, fixed price. Choose this when you know what you want and it is one experience or module. It gives you cost certainty; the trade-off is that changes mid-project need to be re-scoped.'],
      ['h', 'Dedicated team'],
      ['p', 'A ring-fenced Unity, Unreal or 3D art team that works inside your pipeline and sprint cadence. Choose this when the work is ongoing, the backlog will change, or you need extra capacity for months without hiring in-house.'],
      ['h', 'White-label subcontracting'],
      ['p', 'We deliver under your brand, with your NDA and IP terms. Choose this if you are an agency or studio that has won work and needs a production partner your client never has to see.'],
      ['h', 'Prototype sprint'],
      ['p', 'A short paid proof-of-concept. Choose this when the idea is unproven or you have not worked with us before. It answers two questions cheaply: does the concept work, and is this team good?'],
      ['h', 'A quick way to decide'],
      ['ul', ['Clear spec, one deliverable: fixed scope.', 'Evolving product, long timeline: dedicated team.', 'Your client, your brand: white-label.', 'Not sure yet: prototype sprint first.']],
    ] },
  { slug: 'webxr-football-build-on-7news', date: '2026-11-28', img: 'gzjs31G0H6Q', tags: ['News', 'WebXR'],
    title: 'Our Multiplayer WebXR Football Build Was Featured on 7NEWS',
    desc: 'The WebXR Football Mindset Experience, a cross-platform multiplayer sports-psychology build by Iconic Spark, was picked up by Australian national news.',
    body: [
      ['p', 'One of our builds made it onto Australian national news. The WebXR Football Mindset Experience, shown as Brains, Boots & Beyond VR, was picked up in coverage by 7NEWS.'],
      ['h', 'What the build is'],
      ['p', 'It is a cross-platform sports-psychology experience for football. Players join the same session from a VR headset or a desktop browser, so a group can take part together without everyone needing a headset.'],
      ['h', 'Why we built it for the web'],
      ['p', 'Running in the browser removes the biggest barrier for a programme like this: installation. Participants open a link and they are in. That is the same reason we use WebXR for our education and exhibit worlds.'],
      ['h', 'Planning something similar?'],
      ['p', 'This was a client project, so the build itself is not publicly available. If you are planning something similar for sport, education or training, we would be glad to talk it through.'],
    ] },
];
const fmtDate = d => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const blogCard = b => `<article class="card reveal"><a class="thumb" href="blog-${b.slug}.html" aria-label="${esc(b.title)}"><span class="ph" aria-hidden="true">${esc(b.tags[0])}</span><img src="${yt(b.img)}" data-yt="${b.img}" alt="" loading="lazy" decoding="async"></a>
  <div class="card-body"><div class="tags">${b.tags.map(t => `<span>${t}</span>`).join('')}<span>${fmtDate(b.date)}</span></div><h3><a href="blog-${b.slug}.html">${esc(b.title)}</a></h3><p>${esc(b.desc)}</p>
  <div class="card-links">${linkArrow(`blog-${b.slug}.html`, 'Read article')}</div></div></article>`;
const LEGAL = [
  ['privacy-policy', 'Privacy Policy', 'vr', 'Box By Box: Unbox It', 'Our general games policy, with the terms for Box By Box: Unbox It on Meta Horizon Store and Steam.'],
  ['privacy-policy-card-shop-rivals', 'Privacy Policy — Card Shop Rivals', 'vr', 'Card Shop Rivals', 'Policy for Card Shop Rivals on Meta Horizon Store and Steam.'],
  ['privacy-policy-appointment-app', 'Privacy Policy — Appointment App', 'vr', 'Appointment: Night Shift Escape', 'Policy for Appointment: Night Shift Escape on Meta Horizon Store and Steam.'],
  ['privacy-policy-steam', 'Privacy Policy — Steam Games', 'steam', 'Steam Games', 'Applies to all PC and PC VR games published by Iconic Spark Studio on Steam.'],
  ['privacy-policy-android-games', 'Privacy Policy — Android Games', 'android', 'Android Games', 'Applies to all Android games published by Iconic Spark Studio on Google Play.'],
  ['privacy-policy-ios', 'Privacy Policy — iOS Games', 'ios', 'iOS Games', 'Applies to all iOS games and apps published by Iconic Spark Studio on the App Store.'],
];
const LEGAL_GROUPS = [
  ['vr', 'VR', 'Meta Quest · Meta Horizon Store · SteamVR'],
  ['steam', 'Steam', 'Steam · PC & PC VR'],
  ['android', 'Android', 'Google Play'],
  ['ios', 'iOS', 'Apple App Store'],
];
// Steam policy: written from the wording of the per-game policies on the previous site (no Steam-wide policy existed there).
const STEAM_POLICY = [
  ['h', 'Privacy Policy for Iconic Spark Steam Games'],
  ['p', 'Effective date: 28 November 2026'],
  ['p', 'Iconic Spark Studio ("we", "us", "our") develops and publishes PC and PC VR games. This Privacy Policy applies to all games published by Iconic Spark Studio on Steam (each a "Game"). It explains what information may be collected when you play our Games, how it is used, and the choices you have. By downloading or playing a Game you agree to this Privacy Policy. If you do not agree, please do not use our Games.'],
  ['h', 'Information We Collect'],
  ['p', 'Our Games do not directly collect personal information from players. They do not ask for your name, email address, phone number, contacts, photos or precise location. Your settings and local save data are stored on your own computer.'],
  ['h', 'Information Collected by Steam'],
  ['p', 'Our Games are distributed through Steam and use Steam platform services such as your Steam account, achievements, cloud saves, friends and matchmaking. Steam is operated by Valve Corporation, which collects and processes account, purchase and usage data under its own privacy policy: https://store.steampowered.com/privacy_agreement/'],
  ['h', 'Online Multiplayer'],
  ['p', 'Some Games offer online multiplayer. When you play online, your Steam display name and your in-game actions are visible to the other players in your session, and gameplay data is passed through networking service providers for the sole purpose of running that session.'],
  ['h', 'How We Use Information'],
  ['p', 'Any data collected through platform services is used solely to provide the Game, improve the gameplay experience, fix bugs and analyse performance. We do not sell or share personal data with third parties.'],
  ['h', 'Purchases'],
  ['p', 'Games and any downloadable content are purchased through Steam. Payments are handled entirely by Valve. We do not receive or store your payment card details.'],
  ['h', "Children's Privacy"],
  ['p', 'Our Games are not directed at children under the age of 13. We do not knowingly collect personal information from children under 13.'],
  ['h', 'Data Security'],
  ['p', 'We implement appropriate technical and organisational measures to protect any information associated with your use of our Games.'],
  ['h', 'Your Rights and Choices'],
  ['p', 'Depending on where you live (for example under the GDPR or the CCPA/CPRA) you may have the right to access, correct, delete or restrict the use of your personal data, or to object to its processing. To make a request, contact us using the details below. For data held by Steam, you can also use the privacy tools in your Steam account.'],
  ['h', 'Changes to This Policy'],
  ['p', 'We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated effective date. Continued use of a Game after changes constitutes acceptance of the updated policy.'],
  ['h', 'Contact Us'],
  ['p', 'Iconic Spark Studio, Peshawar, Pakistan'],
  ['p', 'Email: azamkhan7722445@gmail.com'],
];
// iOS policy: the Android Games policy adapted for Apple's platform (no iOS policy existed on the previous site).
const IOS_POLICY = [
  ['h', 'Privacy Policy for Iconic Spark iOS Games'],
  ['p', 'Effective date: 28 November 2026'],
  ['p', 'Iconic Spark Studio ("we", "us", "our") develops and publishes mobile games for iOS and iPadOS. This Privacy Policy applies to all iOS games and apps published by Iconic Spark Studio on the Apple App Store (each a "Game"). It explains what information may be collected when you play our Games, how it is used, and the choices you have. By downloading or playing a Game you agree to this Privacy Policy. If you do not agree, please do not use our Games.'],
  ['h', 'Information We Collect'],
  ['p', 'Our Games do not require you to create an account and do not ask for your name, email address, phone number, contacts, photos or precise location. We do not knowingly collect personal information directly from you. Your game progress, settings and preferences are stored locally on your device.'],
  ['h', 'Information Collected by Third-Party Services'],
  ['p', 'Our Games use third-party services that may automatically collect certain information, which is processed under their own privacy policies. Depending on the Game, this may include: the Apple Identifier for Advertisers (IDFA), only if you allow tracking, and similar device identifiers; device and app information such as device model, operating system version, language, screen size and app version; approximate location derived from your IP address (country or region level only); and gameplay, usage and crash information such as sessions, levels played and performance data.'],
  ['h', 'Third-Party Services We Use'],
  ['p', 'Google AdMob (advertising): https://policies.google.com/privacy and https://support.google.com/admob/answer/6128543'],
  ['p', 'Google Analytics and GameAnalytics (analytics): https://policies.google.com/privacy and https://gameanalytics.com/privacy'],
  ['p', 'Apple App Store and Apple In-App Purchase (app distribution and in-app purchases): https://www.apple.com/legal/privacy/'],
  ['h', 'How We Use Information'],
  ['p', 'We and our partners use the information described above to provide, maintain and improve our Games; to show advertisements; to measure how the Games are used and fix problems; to process and restore in-app purchases; and to comply with legal obligations. We do not sell your personal information.'],
  ['h', 'Advertising and Tracking'],
  ['p', "Our Games may show ads provided by Google AdMob and other advertising partners. These ads may be personalised or non-personalised. On iOS, a Game will ask for your permission through Apple's App Tracking Transparency prompt before your device's advertising identifier is used to track you across apps and websites owned by other companies. You can change this choice at any time in your device settings (Settings, Privacy & Security, Tracking). Where required by law, users in the European Economic Area, the United Kingdom and Switzerland will be asked for consent before personalised ads are shown."],
  ['h', 'In-App Purchases'],
  ['p', 'Some Games offer in-app purchases through the App Store. Payments are handled entirely by Apple. We do not receive or store your payment card details.'],
  ['h', "Children's Privacy"],
  ['p', 'Our Games are not directed to children under 13 (or the minimum age required in your country). We do not knowingly collect personal information from children. If you believe a child has provided personal information, please contact us and we will delete it.'],
  ['h', 'Data Retention and Security'],
  ['p', 'Game data stored on your device remains there until you delete the Game or clear its data. Data held by third-party services is kept according to their own policies. We take reasonable steps to protect information, but no method of electronic storage or transmission is completely secure.'],
  ['h', 'Your Rights and Choices'],
  ['p', 'Depending on where you live (for example under the GDPR or the CCPA/CPRA) you may have the right to access, correct, delete or restrict the use of your personal data, or to object to its processing. To make a request, contact us using the details below.'],
  ['h', 'Changes to This Policy'],
  ['p', 'We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated effective date. Continued use of a Game after changes means you accept the updated policy.'],
  ['h', 'Contact Us'],
  ['p', 'Iconic Spark Studio, Peshawar, Pakistan'],
  ['p', 'Email: azamkhan7722445@gmail.com'],
];

/* --------------------------------------------------------------- helpers */
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const yt = id => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
const ARROW = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M1.5 10.5l9-9M3.5 1.5h7v7"/></svg>';
const PLAY = '<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M4 2.5v15l13-7.5z"/></svg>';
const SPARK = '<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#2DF4A1"/><path d="M22.6 5.5L10 22.4h8.2l-1.6 12.1L29.9 17h-8.6z" fill="#06281a"/></svg>';
const STAR = '<svg viewBox="0 0 40 40" fill="currentColor" aria-hidden="true"><path d="M20 0l4.2 15.8L40 20l-15.8 4.2L20 40l-4.2-15.8L0 20l15.8-4.2z"/></svg>';
const ext = 'target="_blank" rel="noopener"';
const I_PHONE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.500 1.500a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/></svg>';
const I_MAIL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.500 7l8.500 6 8.500-6"/></svg>';
const I_CHAT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.500a8.500 8.500 0 01-12.600 7.400L3 20l1.200-5A8.500 8.500 0 1121 11.500z"/></svg>';
const I_BRIEF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1-4L16.500 4.500a2.100 2.100 0 013 3L8 19l-4 1z"/></svg>';
const iconBtn = (href, label, icon, cls = '', extra = '') => `<a class="btn ${cls}" href="${href}" ${extra}>${icon} ${label}</a>`;
const quickBtns = (cls = '') => iconBtn(`tel:${SITE.phone}`, 'Call us', I_PHONE, cls) + iconBtn(SITE.whatsapp, 'WhatsApp', I_CHAT, cls, ext) + iconBtn(`mailto:${SITE.email}`, 'Email', I_MAIL, cls);
const STRIP_A = () => `
<section class="sheet strip red"><div class="container wrap reveal"><div><h2>Have a project in mind?</h2><p>Get a scoped plan, a team and a timeline. No obligation.</p></div>
  <div class="hero-actions">${btn('contact.html', 'Get a free quote', 'white')}${quickBtns('ghost')}</div></div></section>
`;
const STRIP_B = () => `
<section class="sheet strip ink"><div class="container wrap reveal"><div><h2>Need a dedicated team?</h2><p>Unity, Unreal, VR / AR and 3D art capacity, working inside your pipeline under your NDA.</p></div>
  <div class="hero-actions">${btn('outsourcing.html', 'Hire a team')}${btn('contact.html', 'Book a call', 'ghost')}</div></div></section>
`;
// Drops a call-to-action strip between content sections on the main pages
function withStrips(body) {
  const parts = body.split('<section class="sheet');
  if (parts.length < 4) return body;
  let out = parts[0];
  for (let i = 1; i < parts.length; i++) {
    if (i === 3) out += STRIP_A().trim() + '\n\n';
    if (i === 5) out += STRIP_B().trim() + '\n\n';
    out += '<section class="sheet' + parts[i];
  }
  return out;
}
const btn = (href, label, cls = '', extra = '') => `<a class="btn ${cls}" href="${href}" ${extra}>${label} ${ARROW}</a>`;
const linkArrow = (href, label, extra = '') => `<a class="link-arrow" href="${href}" ${extra}>${label} ${ARROW}</a>`;
const head2 = (a, b, kicker = '', p = '') => `<div class="sec-head reveal"><div>${kicker ? `<div class="sec-kicker">${kicker}</div>` : ''}<h2><span>${a}</span><span class="outline">${b}</span></h2></div>${p ? `<p>${p}</p>` : ''}</div>`;

function thumb(img, title, video, badge, live) {
  const src = img?.yt ? yt(img.yt) : img?.steam ? `https://cdn.cloudflare.steamstatic.com/steam/apps/${img.steam}/header.jpg` : img?.src || '';
  const inner = `<span class="ph" aria-hidden="true">${esc(title)}</span>` +
    (src ? `<img src="${src}" ${img.yt ? `data-yt="${img.yt}"` : ''} alt="${esc(title)}" loading="lazy" decoding="async">` : '') +
    (badge ? `<span class="badge${live ? ' live' : ''}">${badge}</span>` : '') +
    (video ? `<span class="play"><i>${PLAY}</i></span>` : '');
  return video
    ? `<button class="thumb" type="button" data-video="${video}" data-title="${esc(title)}" aria-label="Play video: ${esc(title)}">${inner}</button>`
    : `<div class="thumb">${inner}</div>`;
}
const gameCard = g => `<article class="card reveal" data-cat="${g.cat}">${thumb(g.img, g.t, g.video, g.badge, g.badge === 'Live')}
  <div class="card-body"><div class="tags">${g.tags.map(t => `<span>${t}</span>`).join('')}</div><h3>${esc(g.t)}</h3><p>${g.d}</p>
  <div class="card-links">${g.links.map(([l, u]) => linkArrow(u, l, ext)).join('')}${g.video ? linkArrow(`https://www.youtube.com/watch?v=${g.video}`, 'Watch trailer', `data-video="${g.video}" data-title="${esc(g.t)}"`) : ''}</div></div></article>`;
const worldCard = ([name, ver, slug, vid]) => `<article class="card reveal">${thumb(vid ? { yt: vid } : { src: `assets/img/worlds/${slug}.jpg` }, name, null, 'Live', true)}
  <div class="card-body"><div class="tags"><span>Salty Sharks Metaverse</span><span>WebXR</span><span>No install</span></div><h3>${esc(name)}</h3>
  <div class="card-links">${linkArrow(SITE.worlds, 'Play on saltysharks.io', ext)}${vid ? linkArrow(`https://www.youtube.com/watch?v=${vid}`, 'Watch', `data-video="${vid}" data-title="${esc(name)}"`) : ''}</div></div></article>`;
const videoCard = ([id, title, cat]) => `<article class="card reveal" data-cat="${cat}">${thumb({ yt: id }, title, id)}
  <div class="card-body"><h3>${esc(title)}</h3></div></article>`;
const rows = list => `<div class="rows reveal">${list.map(([t, d, where, u]) => `<a href="${u}" ${ext}><h3>${esc(t)}</h3><span>${d}</span><em>${where} ${ARROW}</em></a>`).join('')}</div>`;
const marquee = () => { const one = TICKER.map(t => `<span class="marquee-item">${t} ${STAR}</span>`).join(''); return `<div class="marquee" aria-hidden="true"><div class="marquee-track">${one}${one}${one}${one}</div></div>`; };
const svcList = () => `<div class="svc reveal">${SERVICES.map(([t, d], i) => `<a class="svc-row" href="services.html#s${i + 1}"><span class="num">${String(i + 1).padStart(2, '0')}</span><h3>${t}</h3><p>${d}</p>${ARROW}</a>`).join('')}</div>`;
const clients = () => `<ul class="clients reveal">${CLIENTS.map(c => `<li>${c}</li>`).join('')}<li><a href="contact.html" style="color:inherit">You?</a></li></ul>`;
const stats = () => `<div class="stats reveal">${[['10', 'Live WebXR worlds, self-hosted'], ['6', 'Titles on Meta Horizon Store & Steam'], ['7', 'Partner studios & platforms'], ['5', 'Regions served: US, CA, AU, UK, Gulf']].map(([n, l]) => `<div class="stat"><b>${n}</b><span>${l}</span></div>`).join('')}</div>`;
const pageHero = (title, sub, crumb, img = HERO_VIDEO) => `<section class="page-hero"><div class="hero-bg"><img src="${yt(img)}" data-yt="${img}" alt="" fetchpriority="high"></div><div class="container">
  <div class="crumbs"><a href="index.html">Home</a><i>/</i>${crumb}</div><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div></section>`;

// Continuous scrolling: at the end of each page, scrolling further plays a transition and opens the next page
const FLOW = ['index.html', 'games.html', 'worlds.html', 'services.html', 'outsourcing.html', 'showreel.html', 'blog.html', 'about.html', 'contact.html'];
const FLOW_LABEL = { 'index.html': 'Home', 'games.html': 'Games', 'worlds.html': 'WebXR Worlds', 'services.html': 'Services', 'outsourcing.html': 'Outsourcing', 'showreel.html': 'Showreel', 'blog.html': 'Blog', 'about.html': 'About', 'contact.html': 'Contact' };
function layout({ file, title, desc = SITE.desc, body, cta = true, strips = true, ld: pageLd = [], ogImage }) {
  const canon = `${SITE.url}/${file === 'index.html' ? '' : file.replace(/\.html$/, '')}`;
  const full = file === 'index.html' ? `${SITE.name} — ${SITE.tagline}` : `${title} — ${SITE.name}`;
  const nextFile = FLOW[FLOW.indexOf(file) + 1] && FLOW.indexOf(file) > -1 ? FLOW[FLOW.indexOf(file) + 1] : null;
  const prevFile = FLOW.indexOf(file) > 0 ? FLOW[FLOW.indexOf(file) - 1] : null;
  const ld = { '@context': 'https://schema.org', '@type': 'Organization', name: SITE.name, url: SITE.url, logo: SITE.url + '/assets/img/logo-full.png', email: SITE.email, telephone: SITE.phone, founder: { '@type': 'Person', name: SITE.founder }, address: { '@type': 'PostalAddress', addressLocality: 'Peshawar', addressCountry: 'PK' }, sameAs: ['https://www.youtube.com/@iconicspark1264'], description: SITE.desc, areaServed: ['United States', 'Canada', 'Australia', 'United Kingdom', 'Gulf region'], telephone: SITE.phone, slogan: SITE.tagline, hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Services', itemListElement: SERVICES.map(([t, d]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: t, description: d } })) }, knowsAbout: ['Game development outsourcing', 'Unity development', 'Unreal Engine development', 'VR development', 'AR development', 'WebXR', 'Digital twins', 'Spatial AI', '3D game art', 'Multiplayer networking'] };
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canon}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canon}">
<meta property="og:image" content="${ogImage || yt(HERO_VIDEO)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0d0f10">
<script>try{var d=sessionStorage.getItem('isx-next');if(d){sessionStorage.removeItem('isx-next');document.documentElement.classList.add(d==='up'?'is-entering-up':'is-entering')}}catch(e){}</script>
${SITE.googleVerify ? `<meta name="google-site-verification" content="${SITE.googleVerify}">` : ''}${SITE.bingVerify ? `<meta name="msvalidate.01" content="${SITE.bingVerify}">` : ''}
${SITE.googleTag ? `<script async src="https://www.googletagmanager.com/gtm.js?id=${SITE.googleTag}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());</script>` : ''}
${SITE.ga4 ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${SITE.ga4}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${SITE.ga4}');</script>` : ''}
${SITE.clarity ? `<script>(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script","${SITE.clarity}");</script>` : ''}
<link rel="alternate" type="text/plain" href="llms.txt" title="Plain-text summary of Iconic Spark for AI assistants">
<link rel="icon" href="assets/img/favicon.png" type="image/png">
<link rel="apple-touch-icon" href="assets/img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Anton&family=Unbounded:wght@300;400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/style.css?v=${ASSET_V}">
${[...(file === 'index.html' ? [ld] : []), ...pageLd].map(x => `<script type="application/ld+json">${JSON.stringify(x)}</script>`).join('\n')}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header"><div class="container bar">
  <a class="brand" href="index.html" aria-label="${SITE.name} home"><img src="assets/img/logo-mark.png" alt=""><span>Iconic <b>Spark</b></span></a>
  <button class="nav-toggle" type="button" aria-label="Menu" aria-expanded="false" aria-controls="nav"><span></span><span></span><span></span></button>
  <nav class="nav" id="nav" aria-label="Primary"><ul>${NAV.map(([h, l]) => `<li${h === 'index.html' || h === 'contact.html' ? ' class="m-only"' : ''}><a href="${h}"${h === file || (h === 'privacy.html' && file.startsWith('privacy')) || (h === 'blog.html' && file.startsWith('blog')) ? ' aria-current="page"' : ''}>${l}</a></li>`).join('')}</ul></nav>
  ${btn('contact.html', 'Hire us', 'sm header-cta')}
</div></header>
<main id="main">
${strips && cta ? withStrips(body) : body}
${cta ? `<section class="cta"><div class="container wrap reveal"><h2><span>Let’s build</span><br><span class="outline">Together</span></h2>
  <div><p>Tell us what you are making. We reply with a scoped plan, a team and a timeline, and a prototype sprint if you want to test us first.</p><div class="hero-actions">${btn('contact.html', 'Start a project', 'dark')}${quickBtns('ghost')}</div></div></div></section>` : ''}
</main>
<footer class="site-footer"><div class="container">
  <div class="footer-grid">
    <div><a class="brand" href="index.html"><img src="assets/img/logo-mark.png" alt=""><span>Iconic <b>Spark</b></span></a>
      <p>${SITE.tagline}.<br>${SITE.location}. Delivering for clients in the United States, Canada, Australia, the United Kingdom and the Gulf.</p>
      <div class="socials"><a href="${SITE.youtube}" ${ext} aria-label="YouTube"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.2a3 3 0 00-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 001 7.2 31 31 0 00.5 12 31 31 0 001 16.800a3 3 0 002.1 2.1c1.900.5 8.900.5 8.900.5s7 0 8.900-.5a3 3 0 002.1-2.1 31 31 0 00.5-4.800 31 31 0 00-.5-4.800zM9.800 15.300V8.700l5.700 3.300z"/></svg></a>
      <a href="mailto:${SITE.email}" aria-label="Email"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.500 7l8.500 6 8.500-6"/></svg></a>
      <a href="${SITE.drive}" ${ext} aria-label="Builds and APK library"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 4v11m0 0l-4-4m4 4l4-4M5 19h14"/></svg></a></div></div>
    <div><h4>Studio</h4><ul>${NAV.slice(1).map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join('')}<li><a href="shop.html">Shop</a></li></ul></div>
    <div><h4>Play</h4><ul><li><a href="${SITE.worlds}" ${ext}>Salty Sharks Metaverse</a></li><li><a href="games.html#published">Meta Horizon Store</a></li><li><a href="games.html#published">Steam</a></li><li><a href="games.html#mobile">App Store &amp; Google Play</a></li><li><a href="${SITE.drive}" ${ext}>Builds &amp; APK library</a></li></ul></div>
    <div><h4>Contact</h4><ul><li>${SITE.founder}, Founder &amp; CEO</li><li><a href="mailto:${SITE.email}">${SITE.email}</a></li><li><a href="tel:${SITE.phone}">${SITE.phoneLabel}</a></li><li>${SITE.location}</li><li><a href="${SITE.youtube}" ${ext}>youtube.com/@iconicspark1264</a></li></ul></div>
  </div>
  <div class="footer-bottom"><span>© <span id="year">2026</span> ${SITE.name}. All rights reserved.</span>
    <ul><li><a href="privacy.html">Privacy policies</a></li>${LEGAL_GROUPS.map(([g, l]) => `<li><a href="privacy.html#${g}">${l}</a></li>`).join('')}</ul></div>
</div></footer>
${nextFile ? `<a class="next-page" href="${nextFile}" data-next aria-label="Next page: ${FLOW_LABEL[nextFile]}"><span class="np-label">Keep scrolling</span><span class="np-title">Next: ${FLOW_LABEL[nextFile]} ${ARROW}</span><span class="np-bar"><i></i></span></a>` : ''}
${prevFile ? `<a class="prev-page" href="${prevFile}" data-prev aria-label="Previous page: ${FLOW_LABEL[prevFile]}"><span>Back to ${FLOW_LABEL[prevFile]}</span><i></i></a>` : ''}
<div class="curtain" aria-hidden="true"><i></i><i></i><i></i></div>
<div class="fab" aria-label="Quick contact">
  <a href="${SITE.whatsapp}" ${ext} class="fab-wa">${I_CHAT}<span>WhatsApp</span></a>
  <a href="tel:${SITE.phone}" class="fab-call">${I_PHONE}<span>Call</span></a>
  <a href="mailto:${SITE.email}" class="fab-mail">${I_MAIL}<span>Email</span></a>
  <a href="contact.html" class="fab-main">${I_BRIEF}<span>Get a quote</span></a>
</div>
<div class="modal" id="video-modal" role="dialog" aria-modal="true" aria-label="Video player"><div class="modal-box"><div class="modal-bar"><span class="modal-title"></span><button class="modal-close" type="button">Close ✕</button></div><div class="modal-frame"></div></div></div>
<script src="assets/js/main.js?v=${ASSET_V}" defer></script>
</body>
</html>
`;
}

/* ----------------------------------------------------------------- pages */
const pages = [];
const byTitle = t => GAMES.find(g => g.t === t);

pages.push({ file: 'index.html', title: 'Home', body: `
<section class="hero"><div class="hero-bg"><img src="${yt(HERO_VIDEO)}" data-yt="${HERO_VIDEO}" alt="" fetchpriority="high"></div>
  <div class="container">
    <div class="eyebrow">${SITE.tagline}</div>
    <h1 class="display"><span class="row">We build</span><span class="row"><span class="pill-img"><img src="${yt('dwPZFLN05uU')}" data-yt="dwPZFLN05uU" alt=""></span><span class="outline">Worlds</span></span></h1>
    <p class="hero-sub">Games, VR / AR / MR and WebXR experiences, and the AI layer on captured reality: photoreal, animated 4D, AI-operable digital twins for enterprise.</p>
    <div class="hero-actions">${btn('contact.html', 'Start a project')}${btn('outsourcing.html', 'Hire a team', 'ghost')}<button class="btn ghost" type="button" data-video="${HERO_VIDEO}" data-title="Game Trailer Showreel 2026">Watch showreel ${PLAY}</button></div>
    <div class="hero-meta"><span>Meta Horizon Store</span><span>Steam</span><span>WebXR</span><span>App Store</span><span>Google Play</span></div>
  </div></section>

<section class="sheet flush-top">${marquee()}
  <div class="container" style="padding-top:100px">
    <div class="split wide-left">
      <div class="reveal"><div class="sec-kicker">Who we are</div>
        <p class="lead"><strong>Iconic Spark is a game art and immersive technology studio.</strong> Developers, 3D and 2D artists, technical artists and designers building <strong>real-time interactive experiences</strong> across VR, AR, MR, WebXR, PC and mobile.</p></div>
      <div class="reveal"><p>We work two ways: as a direct product studio shipping our own titles to the Meta Horizon Store, Steam and the open web, and as an embedded subcontract partner for international studios and agencies that need senior Unity, Unreal and spatial-computing capacity without hiring in-house.</p>
        <p>Everything in our portfolio is shipped, live and playable. Our WebXR platform runs on our own virtual private servers, so clients get dedicated infrastructure, private staging environments and full control over data residency.</p>
        ${linkArrow('about.html', 'More about the studio')}</div>
    </div>
    <div class="mt">${stats()}</div>
  </div></section>

<section class="sheet band"><div class="container">
  <div class="split wide-left"><div class="reveal"><div class="sec-kicker">Outsourcing · Dedicated teams</div>
    <h2 style="font-size:clamp(44px,6.6vw,104px)"><span>Hire your game team</span><br><span class="outline">In Pakistan</span></h2></div>
  <div class="reveal"><p style="font-size:15px;font-weight:400">Have a project and need the people to build it? Outsource it to us, or add a dedicated Unity, Unreal, VR / AR or 3D art team to your own. White-label, under your NDA, with source files and full IP handed over.</p>
    <ul class="checks" style="margin-bottom:30px"><li>Dedicated team or fixed-scope delivery</li><li>Already delivering for the US, Canada, Australia, UK and Gulf</li><li>Start with a short paid prototype sprint</li></ul>
    <div class="hero-actions">${btn('outsourcing.html', 'Outsource to us', 'dark')}${btn('contact.html', 'Talk to us', 'ghost-dark')}</div></div></div>
</div></section>

<section class="sheet dark"><div class="container">
  ${head2('Our', 'Games', 'Shipped, live and playable', 'Original IP and client work across Quest, Steam and the browser. Hit play on any card to watch the trailer.')}
  <div class="grid c3">${FEATURED.map(t => gameCard(byTitle(t))).join('')}</div>
  <div class="center mt">${btn('games.html', 'View all projects')}</div>
</div></section>

<section class="sheet"><div class="container">
  ${head2('What', 'We do', 'Capabilities', 'From captured reality to store submission: one studio for engineering, art and live operations.')}
  ${svcList()}
</div></section>

<section class="sheet alt"><div class="container">
  ${head2('Live', 'WebXR Worlds', 'Client project · Salty Sharks Metaverse', 'Ten browser-native 3D worlds we built for the Salty Sharks Metaverse. Desktop, mobile and VR headsets, with no download.')}
  <div class="grid c4">${[WORLDS[8], WORLDS[7], WORLDS[9], WORLDS[1]].map(worldCard).join('')}</div>
  <div class="center mt">${btn('worlds.html', 'All ten worlds', 'dark')}</div>
</div></section>

<section class="sheet"><div class="container">
  ${head2('Working', 'With', 'Partners', 'White-label, subcontract and co-development partner to studios, agencies and platforms. References on request, subject to each client’s NDA.')}
  ${clients()}
</div></section>

<section class="sheet alt"><div class="container">
  ${head2('From the', 'Blog', 'Insights', 'Guides and news on game development, VR, WebXR and outsourcing.')}
  <div class="grid c3">${BLOG.slice(0, 3).map(blogCard).join('')}</div>
  <div class="center mt">${btn('blog.html', 'All articles', 'dark')}</div>
</div></section>` });

const gameFilters = [['all', 'All'], ['published', 'Published'], ['originals', 'Original IP'], ['webxr', 'Browser / WebXR'], ['education', 'Education & training']];
pages.push({ file: 'games.html', title: 'Games & Projects', desc: 'Published titles on Meta Horizon Store and Steam, browser-playable WebXR releases, education and simulation work, metaverse platforms and mobile games by Iconic Spark.', body: `
${pageHero('Games <span class="outline">&amp; Projects</span>', 'Shipped and live on commercial storefronts, playable in the browser, or in active development as our own IP.', 'Games', 'Ws9kPkVByIk')}
<section class="sheet" id="published"><div class="container">
  ${head2('Our', 'Portfolio', 'Titles')}
  <div class="chips filters" data-filter-group="#game-grid" role="group" aria-label="Filter projects">${gameFilters.map(([k, l], i) => `<button class="chip${i ? '' : ' is-on'}" type="button" data-filter="${k}" aria-pressed="${i ? 'false' : 'true'}">${l}</button>`).join('')}</div>
  <div class="grid c3" id="game-grid">${GAMES.map(gameCard).join('')}</div>
</div></section>
<section class="sheet dark" id="metaverse"><div class="container">
  ${head2('Metaverse', '&amp; Web3', 'Persistent worlds', 'We build and support large persistent social platforms: avatars, land, economies, streaming content and cross-platform clients.')}
  ${rows(METAVERSE)}
</div></section>
<section class="sheet" id="mobile"><div class="container">
  ${head2('Mobile', 'Portfolio', 'iOS & Android', 'Live titles across iOS and Android, including sports, simulation and real-time multiplayer shooters shipped for publishing partners.')}
  ${rows(MOBILE)}
</div></section>
<section class="sheet alt"><div class="container">
  <div class="split"><div class="reveal"><div class="sec-kicker">Education & simulation</div><p class="lead"><strong>Learning experiences for schools, publishers and training providers.</strong> Anatomy, earth science, physics and sports performance, delivered as guided, assessable interactive modules.</p></div>
  <div class="reveal"><p>See the anatomy and earth-science worlds on our WebXR platform: Respiratory System, Skeleton System, Rocks &amp; Soil and Pyramids of Giza.</p><div class="hero-actions">${btn('worlds.html', 'Explore the worlds', 'dark')}<button class="btn" type="button" data-video="cGbS_DRf4Kw" data-title="Educational demo reel">Educational reel ${PLAY}</button></div></div></div>
</div></section>` });

pages.push({ file: 'worlds.html', title: 'Live WebXR Worlds', desc: 'Ten browser-native 3D worlds built by Iconic Spark for the Salty Sharks Metaverse. Run on desktop, mobile and VR headsets with no download.', body: `
${pageHero('Live <span class="outline">WebXR Worlds</span>', 'A production platform of ten browser-native 3D worlds running on our own virtual private servers. Each world runs in-browser on desktop, mobile and VR headsets with no download, and is versioned and maintained as a live product.', 'WebXR Worlds', 'jeFByoiNYZI')}
<section class="sheet"><div class="container">
  ${head2('Explore', 'The worlds', 'Client project · Salty Sharks Metaverse', 'Built by Iconic Spark for Salty Sharks. To play, head to saltysharks.io.')}
  <div class="center reveal" style="margin:-20px 0 50px">${btn(SITE.worlds, 'Play on saltysharks.io', 'dark', ext)}</div>
  <div class="grid c3">${WORLDS.map(worldCard).join('')}</div>
</div></section>
<section class="sheet dark"><div class="container">
  <div class="split"><div class="reveal"><div class="sec-kicker">Infrastructure</div><p class="lead"><strong>Hosted, versioned and maintained by Iconic Spark</strong> on dedicated VPS infrastructure.</p></div>
  <div class="reveal"><ul class="checks"><li>Build pipeline and release management</li><li>CDN delivery and uptime monitoring</li><li>Private staging environments for client review</li><li>Full control over data residency</li><li>Headset, desktop and mobile from one build</li></ul>
  <div class="mt-s">${btn(SITE.worlds, 'Visit saltysharks.io', '', ext)}</div></div></div>
</div></section>` });

pages.push({ file: 'services.html', ld: [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: GENERAL_FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }], title: 'Services', desc: 'Digital twins, Physical AI and Spatial AI, enterprise VR training, WebXR platforms, multiplayer networking, 3D content production and game development by Iconic Spark.', body: `
${pageHero('What <span class="outline">We do</span>', 'Senior Unity, Unreal and spatial-computing capacity, from a single prototype to a full embedded team.', 'Services', 'FVd3r8XrWJs')}
<section class="sheet"><div class="container">
  ${head2('Our', 'Services', 'Capabilities')}
  <div class="grid c3">${SERVICES.map(([t, d], i) => `<div class="tile reveal" id="s${i + 1}"><div class="ico">${String(i + 1).padStart(2, '0')}</div><h3>${t}</h3><p>${d}</p>${linkArrow('contact.html#topic=' + encodeURIComponent(t), 'Get a quote')}</div>`).join('')}
    <div class="tile reveal" style="background:var(--primary);border-color:var(--primary)"><div class="ico" style="background:var(--primary-ink);color:var(--primary)">?</div><h3>Something else</h3><p style="color:var(--primary-ink)">If it is real-time and interactive, we have probably built something close to it.</p>${linkArrow('contact.html', 'Ask us')}</div></div>
</div></section>
<section class="sheet dark"><div class="container">
  ${head2('The AI layer on', 'Captured reality', 'Hot topic', 'Photoreal, animated (4D), AI-operable digital twins for enterprise.')}
  <div class="grid c3"><div class="tile reveal"><div class="ico">A</div><h3>Capture</h3><p>Scans, photogrammetry and 3D scenes of real environments, machinery and spaces, reconstructed as photoreal 4D twins.</p></div>
  <div class="tile reveal"><div class="ico">B</div><h3>Operate</h3><p>A simulation layer AI agents can drive: query the twin and command it in natural language.</p></div>
  <div class="tile reveal"><div class="ico">C</div><h3>Deploy</h3><p>Training, inspection, planning and operations, delivered to headset, desktop and browser.</p></div></div>
</div></section>
<section class="sheet"><div class="container">
  ${head2('How we', 'Engage', 'Ways to work with us')}
  <div class="grid c4">${ENGAGE.map(([t, d], i) => `<div class="tile reveal"><div class="ico">${i + 1}</div><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
  <div class="split mt"><div class="reveal"><div class="sec-kicker">What you get</div><p class="lead"><strong>Your project, your IP,</strong> reviewable from a browser at every stage.</p></div>
  <ul class="checks reveal">${YOU_GET.map(x => `<li>${x}</li>`).join('')}</ul></div>
</div></section>
<section class="sheet"><div class="container">
  ${head2('Questions', 'Answered', 'About Iconic Spark')}
  <div class="faq reveal">${GENERAL_FAQ.map(([q, a]) => `<details><summary><h3>${esc(q)}</h3></summary><p>${esc(a)}</p></details>`).join('')}</div>
</div></section>
<section class="sheet alt"><div class="container">
  ${head2('Technology', 'Stack', 'Tools')}
  <div class="chips reveal">${STACK.map(s => `<span class="chip" style="cursor:default">${s}</span>`).join('')}</div>
</div></section>` });

pages.push({ file: 'outsourcing.html', title: 'Game Development Outsourcing in Pakistan — Hire a Dedicated Team',
  desc: 'Outsource game development, VR / AR, WebXR and 3D art to Iconic Spark in Pakistan. Dedicated Unity and Unreal teams, white-label under your NDA, full IP transfer. Clients in the US, Canada, Australia, UK and Gulf.',
  ld: [
    { '@context': 'https://schema.org', '@type': 'Service', name: 'Game development outsourcing and dedicated teams', serviceType: 'Game development outsourcing', description: 'Outsourced game development, VR / AR / MR, WebXR, multiplayer and 3D art production, and dedicated Unity and Unreal teams, delivered from Pakistan as fixed-scope projects, staff augmentation or white-label subcontracting.', provider: { '@type': 'Organization', name: SITE.name, url: SITE.url, email: SITE.email, telephone: SITE.phone, address: { '@type': 'PostalAddress', addressLocality: 'Peshawar', addressCountry: 'PK' } }, areaServed: ['United States', 'Canada', 'Australia', 'United Kingdom', 'Gulf region', 'Worldwide'], url: SITE.url + '/outsourcing' },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: OUTSOURCE_FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ],
  body: `
${pageHero('Outsource to <span class="outline">Pakistan</span>', 'Game development outsourcing and dedicated teams. Hand us a project, or add senior Unity, Unreal, VR / AR and 3D art capacity to your own team without hiring in-house.', 'Outsourcing', 'RIiGl-CD5O4')}
<section class="sheet"><div class="container">
  <div class="split wide-left"><div class="reveal"><div class="sec-kicker">Game development outsourcing company</div>
    <p class="lead"><strong>Iconic Spark is a game and immersive technology studio in Peshawar, Pakistan</strong> that international studios, agencies and product companies outsource to. <strong>We build under your brand, your NDA and your IP terms.</strong></p></div>
  <div class="reveal"><p>We already work as a white-label, subcontract and co-development partner for clients in the United States, Canada, Australia, the United Kingdom and the Gulf. The same teams ship our own titles to the Meta Horizon Store, Steam and the open web, so the people you hire have taken products all the way to release.</p>
    <div class="hero-actions">${btn('contact.html', 'Send your brief', 'dark')}${linkArrow('games.html', 'See shipped work')}</div></div></div>
  <div class="mt">${stats()}</div>
</div></section>

<section class="sheet dark"><div class="container">
  ${head2('Who you', 'Can hire', 'Roles and skills', 'Hire one specialist, a full cross-discipline team, or anything in between.')}
  <div class="grid c3">${OUTSOURCE_ROLES.map(([t, d], i) => `<div class="tile reveal"><div class="ico">${String(i + 1).padStart(2, '0')}</div><h3>${t}</h3><p>${d}</p>${linkArrow('contact.html#topic=' + encodeURIComponent('Hire: ' + t), 'Hire now')}</div>`).join('')}</div>
  <div class="center mt">${btn('contact.html#topic=' + encodeURIComponent('Dedicated team'), 'Request a team')}</div>
</div></section>

<section class="sheet"><div class="container">
  ${head2('Ways to', 'Work with us', 'Engagement models')}
  <div class="grid c4">${ENGAGE.map(([t, d], i) => `<div class="tile reveal"><div class="ico">${i + 1}</div><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
  <div class="split mt"><div class="reveal"><div class="sec-kicker">What you get</div><p class="lead"><strong>Your project, your IP,</strong> reviewable from a browser at every stage.</p></div>
  <ul class="checks reveal">${YOU_GET.map(x => `<li>${x}</li>`).join('')}</ul></div>
</div></section>

<section class="sheet alt"><div class="container">
  ${head2('How it', 'Works', 'From first message to delivery')}
  <div class="svc reveal">${OUTSOURCE_STEPS.map(([t, d], i) => `<div class="svc-row"><span class="num">${String(i + 1).padStart(2, '0')}</span><h3>${t}</h3><p>${d}</p><span></span></div>`).join('')}</div>
</div></section>

<section class="sheet"><div class="container">
  ${head2('Trusted', 'Partner to', 'Companies we work with', 'References on request, subject to each client’s NDA.')}
  ${clients()}
</div></section>

<section class="sheet alt"><div class="container">
  ${head2('Questions', 'Answered', 'Outsourcing FAQ')}
  <div class="faq reveal">${OUTSOURCE_FAQ.map(([q, a]) => `<details><summary><h3>${esc(q)}</h3></summary><p>${esc(a)}</p></details>`).join('')}</div>
</div></section>` });

const vidFilters = [['all', 'All'], ['trailer', 'Trailers'], ['vr', 'VR'], ['webxr', 'WebXR'], ['education', 'Education'], ['art', 'Art & environments']];
pages.push({ file: 'showreel.html', title: 'Showreel', desc: 'Trailers, VR captures, WebXR walkthroughs and environment art from Iconic Spark.', body: `
${pageHero('Show<span class="outline">reel</span>', 'Trailers, gameplay captures and art breakdowns. Click any video to play it here.', 'Showreel')}
<section class="sheet dark"><div class="container">
  <div class="card reveal" style="margin-bottom:60px">${thumb({ yt: HERO_VIDEO }, 'Game Trailer Showreel 2026', HERO_VIDEO, 'Featured')}<div class="card-body"><h3>Game Trailer Showreel 2026</h3><p>Cinematic trailers for Steam, Meta Quest and mobile.</p></div></div>
  <div class="chips filters" data-filter-group="#video-grid" role="group" aria-label="Filter videos">${vidFilters.map(([k, l], i) => `<button class="chip${i ? '' : ' is-on'}" type="button" data-filter="${k}" aria-pressed="${i ? 'false' : 'true'}">${l}</button>`).join('')}</div>
  <div class="grid c3" id="video-grid">${VIDEOS.slice(1).map(videoCard).join('')}</div>
  <div class="center mt">${btn(SITE.youtube, 'Full channel on YouTube', '', ext)}</div>
</div></section>` });

pages.push({ file: 'about.html', title: 'About', desc: 'Iconic Spark is a game art and immersive technology studio in Peshawar, Pakistan, delivering for clients in the US, Canada, Australia, the UK and the Gulf.', body: `
${pageHero('About <span class="outline">The studio</span>', `${SITE.location}. Delivering for clients in the United States, Canada, Australia, the United Kingdom and the Gulf.`, 'About', 'gzjs31G0H6Q')}
<section class="sheet"><div class="container">
  <div class="split wide-left"><div class="reveal"><div class="sec-kicker">Who we are</div><p class="lead"><strong>Multiple teams of developers, 3D and 2D artists, technical artists and designers</strong> building real-time interactive experiences across VR, AR, MR, WebXR, PC and mobile.</p></div>
  <div class="reveal"><p>We work two ways: as a direct product studio shipping our own titles to the Meta Horizon Store, Steam and the open web, and as an embedded subcontract partner for international studios and agencies that need senior Unity, Unreal and spatial-computing capacity without hiring in-house.</p>
  <p>Everything in our portfolio is shipped, live and playable. Our WebXR platform runs on our own custom virtual private servers, so clients get dedicated infrastructure, private staging environments and full control over data residency.</p>
  <p><strong style="color:var(--accent);font-weight:500">${SITE.founder}</strong>, Founder &amp; CEO</p></div></div>
  <div class="mt">${stats()}</div>
</div></section>
<section class="sheet dark"><div class="container">
  <div class="split"><div class="reveal"><div class="sec-kicker">In the news</div><h2 style="font-size:clamp(40px,5vw,80px)">Featured on <span class="outline">7NEWS</span></h2><p class="mt-s">Our multiplayer WebXR Football Mindset build, Brains, Boots &amp; Beyond VR, was picked up by Australian national news coverage.</p></div>
  <div class="card reveal">${thumb({ yt: 'gzjs31G0H6Q' }, 'Brains, Boots & Beyond VR — Featured on 7NEWS', 'gzjs31G0H6Q')}</div></div>
</div></section>
<section class="sheet"><div class="container">
  ${head2('Companies we', 'Work with', 'Partners', 'Actively engaged as a white-label, subcontract and co-development partner. References on request, subject to each client’s NDA.')}
  ${clients()}
</div></section>
<section class="sheet alt"><div class="container">
  ${head2('How we', 'Engage', 'Ways to work with us')}
  <div class="grid c4">${ENGAGE.map(([t, d], i) => `<div class="tile reveal"><div class="ico">${i + 1}</div><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
</div></section>` });

pages.push({ file: 'contact.html', title: 'Contact', desc: 'Start a project with Iconic Spark. Fixed-scope delivery, dedicated teams, white-label subcontracting and prototype sprints.', cta: false, body: `
${pageHero('Let’s <span class="outline">Talk</span>', 'Tell us about the project. We reply with a scoped plan, a team and a timeline.', 'Contact', 'rINUsgDeqqc')}
<section class="sheet"><div class="container"><div class="split wide-left">
  <div class="reveal"><div class="sec-kicker">Project brief</div>
    <form class="form" id="contact-form" data-to="${SITE.email}">
      <div><label for="f-name">Your name</label><input id="f-name" name="name" required autocomplete="name"></div>
      <div><label for="f-email">Email</label><input id="f-email" name="email" type="email" required autocomplete="email"></div>
      <div><label for="f-company">Company / studio</label><input id="f-company" name="company" autocomplete="organization"></div>
      <div><label for="f-type">Project type</label><select id="f-type" name="type">${['Game development', 'VR / AR / MR experience', 'WebXR platform', 'Digital twin / Spatial AI', 'Enterprise VR training', '3D art & content', 'Dedicated team / white-label', 'Other'].map(o => `<option>${o}</option>`).join('')}</select></div>
      <div class="full"><label for="f-budget">Engagement</label><select id="f-budget" name="budget">${['Not sure yet', 'Prototype sprint', 'Fixed-scope project', 'Dedicated team / staff augmentation', 'White-label subcontracting'].map(o => `<option>${o}</option>`).join('')}</select></div>
      <div class="full"><label for="f-msg">About the project</label><textarea id="f-msg" name="message" required placeholder="Platforms, timeline, references, anything that helps."></textarea></div>
      <div class="full"><button class="btn dark" type="submit">Send brief ${ARROW}</button></div>
      <p class="form-note full" id="form-status" role="status">Sending opens your email app with the brief filled in.</p>
    </form></div>
  <aside class="contact-card reveal"><h3>Direct line</h3><div class="hero-actions" style="margin-bottom:10px">${quickBtns('sm')}</div><dl>
    <dt>Founder &amp; CEO</dt><dd>${SITE.founder}</dd>
    <dt>Email</dt><dd><a href="mailto:${SITE.email}">${SITE.email}</a></dd>
    <dt>Phone</dt><dd><a href="tel:${SITE.phone}">${SITE.phoneLabel}</a></dd>
    <dt>Studio</dt><dd>${SITE.location}</dd>
    <dt>Showreel</dt><dd><a href="${SITE.youtube}" ${ext}>youtube.com/@iconicspark1264</a></dd>
    <dt>Salty Sharks Metaverse (client project)</dt><dd><a href="${SITE.worlds}" ${ext}>saltysharks.io</a></dd>
    <dt>Video &amp; APK library</dt><dd><a href="${SITE.drive}" ${ext}>Google Drive</a></dd></dl></aside>
</div></div></section>` });

pages.push({ file: 'shop.html', title: 'Shop', desc: 'Game-ready assets from Iconic Spark: prop packs, individual props and full environments.', body: `
${pageHero('Asset <span class="outline">Shop</span>', 'Browse our selection of assets available for purchase online. We offer prop packs, individual props and full environments on multiple storefronts.', 'Shop', 'zvx9KYJ7S-g')}
<section class="sheet"><div class="container">
  <div class="grid c3">${[['zvx9KYJ7S-g', 'Low Poly Environments'], ['ZCaox36d2z0', 'Stylized Golf Course'], ['Ntjmm26S_rA', 'Stylized Racing Environment'], ['YkqDnrkQTnQ', 'Stylized Mobile Environments'], ['iLpS_o_MeBE', 'Characters'], ['uv-5pcw5I2Y', 'Product Models & Animation']].map(([id, t]) => `<article class="card reveal">${thumb({ yt: id }, t, id)}<div class="card-body"><h3>${t}</h3><div class="card-links">${linkArrow('contact.html', 'Enquire')}</div></div></article>`).join('')}</div>
  <p class="center mt reveal">Looking for a specific pack or a custom environment? ${linkArrow('contact.html', 'Get in touch')}</p>
</div></section>` });

// Legal pages: text is carried over verbatim from the previous site (./legacy/*.html)
const decode = s => s.replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const linkify = t => esc(t).replace(/https?:\/\/[^\s<]+[^\s<.,)]/g, u => `<a href="${u}" target="_blank" rel="noopener">${u}</a>`);
function legacyProse(slug) {
  const own = { 'privacy-policy-ios': IOS_POLICY, 'privacy-policy-steam': STEAM_POLICY }[slug];
  if (own) return own.map(([k, t]) => k === 'h' ? `<h3>${esc(t)}</h3>` : `<p>${linkify(t)}</p>`).join('\n');
  const f = path.join(LEGACY, slug + '.html');
  if (!fs.existsSync(f)) return '<p>Policy text pending.</p>';
  const h = fs.readFileSync(f, 'utf8'); const m = h.slice(h.indexOf('role="main"'));
  const re = /<(h[1-3]|p|li)\b[^>]*>([\s\S]*?)<\/\1>/g; let x, out = [], inList = false;
  while ((x = re.exec(m))) {
    const t = decode(x[2].replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
    if (!t || /^iconic spark game studio$/i.test(t) || /^privacy$/i.test(t)) continue;
    const li = x[1] === 'li';
    if (li && !inList) { out.push('<ul>'); inList = true; } if (!li && inList) { out.push('</ul>'); inList = false; }
    if (/^privacy policy - /i.test(t)) continue; // duplicate of the title line that follows
    const heading = x[1] !== 'p' && !li || (t.length < 90 && /^\d+\.\s/.test(t)) || /^privacy policy/i.test(t) && t.length < 80 || (!li && t.length < 60 && !/[.:,@]/.test(t));
    out.push(li ? `<li>${linkify(t)}</li>` : heading ? `<h3>${esc(t)}</h3>` : `<p>${linkify(t)}</p>`);
  }
  if (inList) out.push('</ul>');
  return out.join('\n');
}
for (const [slug, label] of LEGAL) pages.push({ file: slug + '.html', title: label, desc: label + ' for Iconic Spark games and apps.', cta: false, body: `
${pageHero(label.replace('Privacy Policy', 'Privacy <span class="outline">Policy</span>').replace(' — ', '<br><span style="font-size:.45em">') + (label.includes('—') ? '</span>' : ''), '', '<a href="privacy.html">Privacy</a><i>/</i>' + label.replace('Privacy Policy — ', '').replace('Privacy Policy', 'General'))}
<section class="sheet"><div class="container"><div class="prose">${legacyProse(slug)}
<h3>Other policies</h3><ul>${LEGAL.filter(l => l[0] !== slug).map(([s, l]) => `<li><a href="${s}.html">${l}</a></li>`).join('')}<li><a href="privacy.html">All privacy policies</a></li></ul></div></div></section>` });

pages.push({ file: 'privacy.html', strips: false, title: 'Privacy Policies', desc: 'Privacy policies for Iconic Spark VR, Steam, Android and iOS games and apps.', cta: false, body: `
${pageHero('Privacy <span class="outline">Policies</span>', 'How our games and apps handle your information, by platform. Pick the policy for the game you are playing.', 'Privacy')}
<section class="sheet"><div class="container">
  <div class="chips filters reveal">${LEGAL_GROUPS.map(([g, l]) => `<a class="chip" href="#${g}">${l}</a>`).join('')}</div>
  ${LEGAL_GROUPS.map(([g, l, where]) => `<div id="${g}" style="scroll-margin-top:110px;margin-bottom:90px">
    ${head2(l, 'Privacy', where)}
    <div class="grid c3">${LEGAL.filter(x => x[2] === g).map(([slug, , , t, d]) => `<a class="tile reveal" href="${slug}.html" style="display:block"><div class="ico" style="font-size:18px">${{ vr: 'VR', steam: 'PC', android: 'AND', ios: 'iOS' }[g]}</div><h3>${esc(t)}</h3><p>${d}</p><span class="link-arrow" style="margin-top:18px">Read policy ${ARROW}</span></a>`).join('')}</div></div>`).join('')}
  ${SITE.googleTag || SITE.ga4 || SITE.clarity ? `<div class="prose reveal" style="margin-bottom:90px"><h3>This website</h3><p>This website uses ${[(SITE.googleTag || SITE.ga4) && 'Google Analytics', SITE.clarity && 'Microsoft Clarity'].filter(Boolean).join(' and ')} to understand how visitors use it, for example which pages are viewed and which buttons are clicked${SITE.clarity ? ', including anonymised recordings of on-page interactions' : ''}. These services may set cookies and collect device and usage information under their own privacy policies. We use this only to improve the site and do not sell it.</p></div>` : ''}
  <div class="split reveal"><div><div class="sec-kicker">Questions</div><p class="lead"><strong>Something not covered here?</strong> Ask us and we will answer directly.</p></div>
  <div><p>For any privacy question or a data request about an Iconic Spark game or app, email <a href="mailto:${SITE.email}" style="color:var(--accent);border-bottom:2px solid var(--primary)">${SITE.email}</a> or call <a href="tel:${SITE.phone}" style="color:var(--accent);border-bottom:2px solid var(--primary)">${SITE.phoneLabel}</a>.</p>${btn('contact.html', 'Contact us', 'dark')}</div></div>
</div></section>` });

pages.push({ file: 'blog.html', title: 'Blog — Game Development, VR, WebXR and Outsourcing', desc: 'Guides and news from Iconic Spark on game development, VR / AR, WebXR, digital twins and outsourcing to Pakistan.', body: `
${pageHero('The <span class="outline">Blog</span>', 'Guides and news on game development, VR, WebXR, digital twins and outsourcing.', 'Blog', 'vRUVZNNoI-M')}
<section class="sheet"><div class="container">
  <div class="grid c3">${BLOG.map(blogCard).join('')}</div>
</div></section>` });
for (const b of BLOG) pages.push({ file: `blog-${b.slug}.html`, title: b.title, desc: b.desc, strips: false, ogImage: yt(b.img),
  ld: [{ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: b.title, description: b.desc, datePublished: b.date, dateModified: b.date, image: yt(b.img), author: { '@type': 'Organization', name: SITE.name, url: SITE.url }, publisher: { '@type': 'Organization', name: SITE.name, logo: { '@type': 'ImageObject', url: SITE.url + '/assets/img/logo-full.png' } }, mainEntityOfPage: `${SITE.url}/blog-${b.slug}` }],
  body: `
<section class="page-hero"><div class="hero-bg"><img src="${yt(b.img)}" data-yt="${b.img}" alt="" fetchpriority="high"></div><div class="container">
  <div class="crumbs"><a href="index.html">Home</a><i>/</i><a href="blog.html">Blog</a><i>/</i>${b.tags[0]}</div>
  <h1 style="font-size:clamp(38px,5.4vw,84px);max-width:1100px">${esc(b.title)}</h1><p>${fmtDate(b.date)} · ${SITE.name}</p></div></section>
<section class="sheet"><div class="container"><div class="split wide-left">
  <article class="prose"><p style="font-size:16px;color:var(--accent);font-weight:400">${esc(b.desc)}</p>
  ${b.body.map(([k, v]) => k === 'h' ? `<h3>${esc(v)}</h3>` : k === 'ul' ? `<ul>${v.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : `<p>${esc(v)}</p>`).join('\n')}
  <div class="hero-actions" style="margin-top:40px">${btn('contact.html#topic=' + encodeURIComponent(b.title), 'Talk to us about this', 'dark')}${linkArrow('blog.html', 'All articles')}</div></article>
  <aside class="contact-card" style="position:sticky;top:110px"><h3>Need a team for this?</h3><p>Tell us what you are building. We reply with a scoped plan, a team and a timeline.</p>
    <div class="hero-actions" style="margin:22px 0">${btn('contact.html', 'Get a free quote', 'sm')}${btn('outsourcing.html', 'Hire a team', 'sm ghost')}</div>
    <div class="hero-actions">${quickBtns('sm ghost')}</div>
    <dl><dt>More articles</dt>${BLOG.filter(x => x !== b).slice(0, 3).map(x => `<dd style="margin-top:10px"><a href="blog-${x.slug}.html">${esc(x.title)}</a></dd>`).join('')}</dl></aside>
</div></div></section>` });

pages.push({ file: '404.html', title: 'Page not found', cta: false, body: `
<section class="hero"><div class="hero-bg"><img src="${yt(HERO_VIDEO)}" data-yt="${HERO_VIDEO}" alt=""></div><div class="container"><div class="eyebrow">Error 404</div>
<h1 class="display"><span class="row">Game</span><span class="row"><span class="outline">Over</span></span></h1><p class="hero-sub">That page does not exist. Respawn at the home page.</p><div class="hero-actions">${btn('index.html', 'Back to home')}${btn('games.html', 'Our projects', 'ghost')}</div></div></section>` });

/* ------------------------------------------------------------------ write */
fs.mkdirSync(path.join(OUT, 'assets', 'img'), { recursive: true });
// Internal links point at the clean addresses Google treats as canonical (/games, not /games.html)
const cleanUrls = html => html
  .replace(/href="index\.html(#[^"]*)?"/g, (m, h) => `href="./${h || ''}"`)
  .replace(/href="([a-z0-9-]+)\.html(#[^"]*)?"/g, (m, f, h) => `href="${f}${h || ''}"`);
for (const p of pages) fs.writeFileSync(path.join(OUT, p.file), cleanUrls(layout(p)));
const indexable = pages.filter(p => p.file !== '404.html');
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexable.map(p => `  <url><loc>${SITE.url}/${p.file === 'index.html' ? '' : p.file.replace(/\.html$/, '')}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\n# AI assistants and AI search are welcome to read and cite this site\n${['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended', 'Bingbot'].map(b => `User-agent: ${b}\nAllow: /\n`).join('\n')}\nSitemap: ${SITE.url}/sitemap.xml\n`);
// llms.txt: a plain-language summary for AI assistants
fs.writeFileSync(path.join(OUT, 'llms.txt'), `# ${SITE.name}

> ${SITE.name} is a game development, game art and immersive technology studio in ${SITE.location}. It builds games and VR / AR / MR / WebXR experiences, and AI-operable digital twins for enterprise, and it works as an outsourcing and dedicated-team partner for international studios, agencies and product companies.

## Facts
- Location: ${SITE.location}
- Founder & CEO: ${SITE.founder}
- Clients served in: United States, Canada, Australia, United Kingdom, the Gulf
- Contact: ${SITE.email} · ${SITE.phoneLabel} · ${SITE.url}/contact
- Engines and tools: ${STACK.join(', ')}
- Partners: ${CLIENTS.join(', ')}

## Good fit for
- A studio, agency or product company that needs a game, VR / AR / MR or WebXR experience built end to end.
- A team that needs extra senior Unity, Unreal, multiplayer or 3D art capacity without hiring in-house.
- An agency that wants a white-label production partner working under its own brand and NDA.
- Schools, publishers and training providers that need interactive learning modules or assessed VR training.
- Enterprises that want a photoreal digital twin of a real site or machine that AI agents can query and operate.

## About the studio: questions and answers
${GENERAL_FAQ.map(([q, a]) => `### ${q}\n${a}`).join('\n\n')}

## Outsourcing and dedicated teams
${SITE.name} takes outsourced work in four ways:
${ENGAGE.map(([t, d]) => `- ${t}: ${d}`).join('\n')}

Clients receive:
${YOU_GET.map(x => `- ${x}`).join('\n')}

Roles available: ${OUTSOURCE_ROLES.map(r => r[0]).join(', ')}.

## Services
${SERVICES.map(([t, d]) => `- ${t}: ${d}`).join('\n')}

## Shipped work
${GAMES.map(g => `- ${g.t} (${g.tags.join(', ')}): ${g.d}`).join('\n')}
- Ten live WebXR worlds built for the Salty Sharks Metaverse (client project, play at ${SITE.worlds}): ${WORLDS.map(w => w[0]).join(', ')}

## Frequently asked questions
${OUTSOURCE_FAQ.map(([q, a]) => `### ${q}\n${a}`).join('\n\n')}

## Pages
${[['', 'Home'], ['outsourcing', 'Outsourcing and dedicated teams'], ['services', 'Services'], ['games', 'Games and projects'], ['worlds', 'Live WebXR worlds'], ['showreel', 'Showreel'], ['about', 'About the studio'], ['contact', 'Contact'], ['privacy', 'Privacy policies'], ['blog', 'Blog'], ...BLOG.map(b => ['blog-' + b.slug, 'Article: ' + b.title])].map(([u, l]) => `- [${l}](${SITE.url}/${u})`).join('\n')}
`);
// Old Google Sites address /home -> /
fs.writeFileSync(path.join(OUT, 'home.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${SITE.name}</title><link rel="canonical" href="${SITE.url}/"><meta http-equiv="refresh" content="0; url=./"><meta name="robots" content="noindex"></head><body><a href="./">Continue to ${SITE.name}</a></body></html>
`);
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
// Google Search Console ownership file (must stay on the site to remain verified)
fs.writeFileSync(path.join(OUT, 'google04d310fffe73167d.html'), 'google-site-verification: google04d310fffe73167d.html');
// Custom domain for GitHub Pages
fs.writeFileSync(path.join(OUT, 'CNAME'), 'www.iconicsparkstudio.com' + String.fromCharCode(10));
console.log(`Built ${pages.length} pages -> ${OUT}`);
