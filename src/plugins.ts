// thecreatingco music plugins (Mac). Source: thecreatingco.com/music and each plugin's own page.
// Versions and formats are copied from those pages; the window images are the ones they publish.
// Status lives in the registry (src/registry.ts): every plugin is a free public download "while we test".

export type Plugin = {
  id: string;
  name: string;
  /** One line, as on thecreatingco.com/music */
  role: string;
  /** What it does, from the plugin's own page */
  body: string;
  /** Empty when the page does not state one */
  version: string;
  formats: string;
  /** The label the plugin's own page uses */
  label: string;
  href: string;
  image: string;
  w: number;
  h: number;
};

export const plugins: Plugin[] = [
  {
    id: "retrovox", name: "RetroVox", role: "Text-to-speech instrument",
    body: "Type anything and play it as a voice in your DAW. Runs offline, with no account or internet, including the Natural voices and DJ Smokey.",
    version: "0.7.1", formats: "VST3 · AU · Standalone", label: "Test build",
    href: "https://retrovox-thecreatingco.netlify.app/", image: "/photos/plugins/retrovox.webp", w: 900, h: 676
  },
  {
    id: "solfeggio-retuner", name: "Solfeggio Retuner", role: "Retune to 528 or 432 Hz",
    body: "Retune a song to 528 Hz, 432 Hz or your own reference without changing the tempo. Drum hits stay put; only the notes move.",
    version: "", formats: "Mac plugin · Browser", label: "Free",
    href: "https://thecreatingco.com/solfeggio-retuner/#plugin", image: "/photos/plugins/solfeggio-retuner.webp", w: 1400, h: 910
  },
  {
    id: "auto-pitch-poly", name: "Auto Pitch + POLY", role: "Vocal and chord tuning",
    body: "Two tuning plugins: Auto Pitch tunes a vocal, POLY tunes guitar, piano and synth chords.",
    version: "0.1.0 alpha 2", formats: "AU · VST3", label: "Public alpha",
    href: "https://thecreatingco.com/auto-pitch-poly/", image: "/photos/plugins/auto-pitch-poly.webp", w: 1400, h: 1024
  },
  {
    id: "vocal-engine", name: "Vocal Engine by Prem", role: "Vocal effects chain in one plugin",
    body: "Compression, tone, saturation, modulation, layers and space on a live oscilloscope screen. No auto-tune.",
    version: "0.4.0", formats: "AU · VST3 · Standalone", label: "Test build",
    href: "https://thecreatingco.com/vocal-engine/", image: "/photos/plugins/vocal-engine.webp", w: 1280, h: 720
  },
  {
    id: "voxstack", name: "VOXSTACK", role: "Vocal harmonies and pitch correction",
    body: "Turn one vocal into up to 16 harmony voices that stay in key or follow your chords, with built-in pitch correction.",
    version: "0.9.2", formats: "AU · VST3", label: "Beta",
    href: "https://thecreatingco.com/music/voxstack/", image: "/photos/plugins/voxstack.webp", w: 1400, h: 996
  },
  {
    id: "mk-ultra", name: "MK Ultra", role: "Pitch, grains and echoes",
    body: "Tune and harmonize, reshape audio with pitched grains, or mix a sound's hit, body and echo tail separately.",
    version: "1.0.6", formats: "AU · VST3 · CLAP · Standalone", label: "Preview",
    href: "https://thecreatingco.com/music/mk-ultra/", image: "/photos/plugins/mk-ultra.webp", w: 1400, h: 902
  },
  {
    id: "sub-conjurer", name: "Sub Conjurer", role: "Instrument enhancement and sub synthesis",
    body: "Add body, warmth and definition to drums and instruments, or a separate sub-bass layer.",
    version: "0.1.6", formats: "AU · VST3", label: "Beta",
    href: "https://thecreatingco.com/music/sub-conjurer/", image: "/photos/plugins/sub-conjurer.webp", w: 1050, h: 700
  },
  {
    id: "prem-emx-studio", name: "PREM EMX Studio", role: "Groovebox for your DAW",
    body: "A hardware-inspired groovebox for writing drum and synth patterns inside your DAW.",
    version: "0.2.0", formats: "VST3", label: "Testing preview",
    href: "https://thecreatingco.com/music/emx-studio/", image: "/photos/plugins/prem-emx-studio.webp", w: 1280, h: 900
  },
  {
    id: "relay-steps", name: "Relay Steps", role: "Eight-lane step sequencer",
    body: "Write steps and notes, arrange patterns and fit loops to the project tempo, for drums and samples.",
    version: "0.5.0", formats: "AU · VST3", label: "Test build",
    href: "https://thecreatingco.com/relay-steps/", image: "/photos/plugins/relay-steps.webp", w: 1386, h: 1018
  },
  {
    id: "freq", name: "FREQ", role: "Beats you can hear and feel",
    body: "A pulse in the sound, an optional binaural layer for headphones, a body output for a bass shaker and a deep rumble, locked to your song's tempo.",
    version: "3.0.0", formats: "Mac plugin", label: "New 3.0",
    href: "https://thecreatingco.com/solfeggio-retuner/beats/", image: "/photos/plugins/freq.webp", w: 1400, h: 912
  },
  {
    id: "g-funk", name: "G Funk", role: "Patchable synth",
    body: "A semi-modular synth with patch cables, three oscillators, spring reverb and 24 sounds.",
    version: "0.5.1", formats: "AU · VST3", label: "New",
    href: "https://thecreatingco.com/music/g-funk/", image: "/photos/plugins/g-funk.webp", w: 1400, h: 950
  }
];

export const MUSIC_URL = "https://thecreatingco.com/music/";
