export type Project = {
  slug: string;
  title: string;
  category: "hardware" | "software";
  categoryLabel: string;
  shortStatus: string;
  status: string;
  summary: string;
  intro: string;
  tags: string[];
  visual: "visual-lnp" | "visual-notebook" | "visual-mouse";
  coverLabel: string;
  coverSubtitle: string;
  role: string;
  context: string;
  repository?: string;
  repositoryLabel?: string;
  image?: { src: string; alt: string; label: string };
  workflow?: { title: string; text: string }[];
  gallery?: { src: string; alt: string; caption: string }[];
  noteLabel?: string;
  visualCaption: string;
  problem: string[];
  contribution: string[];
  implementation: string[];
  evidence: string[];
  note?: string;
  sources: { label: string; url: string }[];
};

export const projects: Project[] = [
  {
    slug: "lnp-instrumentation",
    title: "LNP instrumentation",
    category: "hardware",
    categoryLabel: "LAB HARDWARE · OPEN SOURCE",
    shortStatus: "Open-source release",
    status: "Firmware, CAD and guides released · Not yet printed or bench-tested",
    summary:
      "An open-source ESP32 two-syringe pump that pushes two liquids together at a set ratio and flow rate, controlled from a phone.",
    intro:
      "A two-channel syringe pump that drives the lipid and mRNA syringes together at a set ratio and flow rate. It runs on an ESP32, and you control it from a phone or laptop through a web page the pump serves itself.",
    tags: [
      "ESP32",
      "C++ · PlatformIO",
      "WebSocket",
      "CNC Shield V3 · A4988",
      "3D-printed parts",
      "GPL-3.0 · CERN-OHL-S",
    ],
    visual: "visual-lnp",
    coverLabel: "LNP",
    coverSubtitle: "ESP32 two-syringe mixer",
    role: "Designer, firmware and web UI · AI-assisted coding",
    context: "mRNA–LNP mixing · Open-source bench instrument",
    repository: "https://github.com/hele211/esp32-lnp-mixer",
    repositoryLabel: "GitHub repository",
    image: {
      src: "/files/lnp-cad-assembly.png",
      alt: "CAD model of the two-syringe ESP32 LNP mixer: pump body, two ball-screw slides with motors, and the electronics box",
      label: "CAD MODEL · CHECKED IN CAD ONLY",
    },
    visualCaption:
      "The complete pump as designed: two 200 mm ball-screw slides, NEMA 17 motors and a slide-in electronics box. Nothing has been printed from these files yet, and the firmware has not been through acceptance testing on the machine.",
    problem: [
      "Making mRNA–lipid nanoparticles at the bench means pushing two liquids together at a chosen ratio and flow rate, repeatably, without a proprietary controller. Two-channel pumps are expensive, and a single-syringe pump cannot hold a fixed mixing ratio.",
      "This project makes the pump something a lab can build and change: open firmware, printable parts and a phone control page, so the mixing step can be set up, repeated and adapted in-house.",
    ],
    contribution: [
      "I designed and built the system: the printable parts and the script that generates them, the ESP32 firmware, the web control page served by the pump, and the build, operating and protocol guides.",
      "AI-assisted coding helped write and test the firmware and interface. The control rules and limits are written down in the repository and tested on the computer.",
    ],
    implementation: [
      "Hardware: a Wemos D1 R32 (ESP32), a CNC Shield V3 with two A4988 stepper drivers at 1/16 stepping, two NEMA 17 motors and two 200 mm ball-screw slides, all on one 12 V supply. The boards sit in a printed box that slides into the top of the pump body; the body, box, two pushers and a chip holder are the only printed parts.",
      "Firmware: C++ on PlatformIO, with Wi-Fi and a WebSocket protocol. A run takes a total volume, a combined flow rate and a ratio, and splits them between the two pumps. Each pump keeps its own calibration factor for each syringe, saved on the pump. Flows the motors cannot reach are refused, never silently reduced.",
      "Control: the web page is served from the ESP32’s own flash (LittleFS), with no app and no cloud. One browser controls the pump at a time; others can watch and press Stop. A held button expires 500 ms after the last keepalive and control expires after 2 s, so a lost connection stops any movement.",
    ],
    workflow: [
      {
        title: "Position",
        text: "Set a zero on each pump and jog the carriage with hold-to-move buttons.",
      },
      {
        title: "Set up",
        text: "Choose the syringe for each pump and its calibration factor.",
      },
      {
        title: "Run",
        text: "Enter total volume, combined flow rate and the ratio; the pump splits the run and shows progress.",
      },
    ],
    evidence: [
      "The repository is public, with the firmware, the web page, printable STL and STEP files, a 3D viewer, a build guide and a 24-second demo video of a full run from the phone.",
      "Software tests run without any hardware: native unit tests for the control rules, browser tests against a simulated pump, and a GitHub Actions regression workflow.",
      "Hardware is not yet validated. The README says so plainly: no part has been printed from these files, the firmware has not been through acceptance testing on the machine, and the operating guide lists the checks to do before relying on it.",
    ],
    noteLabel: "SAFETY LIMITS",
    note: "There are no endstops, and the software Stop does not cut motor power; the control page has no login, so use the 12 V switch. For research and education only, not a medical device and not for clinical or GMP use. Licensed GPL-3.0 for the firmware, CERN-OHL-S-2.0 for the hardware and CC BY-SA 4.0 for the guides and media.",
    gallery: [
      {
        src: "/files/lnp-demo.webp",
        alt: "Demo of a full pump run, from the first tap on the phone to the Complete screen",
        caption:
          "A full run, from the first tap on the phone to the Complete screen. Footage speeds up where the 4× marker shows. The full silent video is in the repository’s releases.",
      },
      {
        src: "/files/lnp-cad-exploded.png",
        alt: "Exploded CAD view of the pump with slides, motors, pushers and electronics box separated",
        caption: "Exploded view: slides, motors, pushers and the electronics box.",
      },
      {
        src: "/files/lnp-print-parts.png",
        alt: "The four printed parts: pump body, electronics box, pusher and chip holder",
        caption:
          "The four printed parts: pump body, electronics box, pusher (twice) and chip holder.",
      },
      {
        src: "/files/lnp-power-wiring.png",
        alt: "Power wiring: 12 V supply through a panel jack and switch to the ESP32 board and motors",
        caption:
          "Power: one 12 V supply through a panel jack and switch to the board and the motors.",
      },
    ],
    sources: [
      { label: "Source repository", url: "https://github.com/hele211/esp32-lnp-mixer" },
      {
        label: "Build guide",
        url: "https://github.com/hele211/esp32-lnp-mixer/blob/main/docs/BUILD_GUIDE.md",
      },
      {
        label: "Demo video",
        url: "https://github.com/hele211/esp32-lnp-mixer/releases/download/demo-v2/lnp-mixer-demo.mp4",
      },
      {
        label: "Research profile",
        url: "https://www.crick.ac.uk/research/find-a-researcher/le-he",
      },
    ],
  },
  {
    slug: "cricknote",
    title: "cRICKnote",
    category: "software",
    categoryLabel: "AI & RESEARCH SOFTWARE",
    shortStatus: "Public repository",
    status: "Development version · 0.1.0",
    summary:
      "A local-first lab-notebook engine connecting Obsidian research records with AI coding agents.",
    intro:
      "An agent-native lab-notebook engine for Obsidian. Structured research records, searchable local context, and auditable tools—driven through Claude Code or Codex.",
    tags: ["TypeScript", "Obsidian", "AI tooling", "SQLite", "Node.js"],
    visual: "visual-notebook",
    coverLabel: "cRICKnote",
    coverSubtitle: "Research records, connected to AI",
    role: "Developer & scientific workflow designer",
    context: "Personal research software project",
    repository: "https://github.com/hele211/crickNote",
    visualCaption:
      "Editorial illustration of the Markdown/CLI workflow—not a screenshot of a hosted application.",
    problem: [
      "A lab notebook should preserve the context behind an experiment, not just its final result. That context spans projects, protocols, reading notes, and the changes made along the way.",
      "AI tools are more useful when they can work with structured scientific records rather than isolated prompts. cRICKnote brings that context into a local, inspectable workflow.",
    ],
    contribution: [
      "I develop cRICKnote around the realities of biological research: how experiments are organised, how protocols are reused, and how evidence is connected to notes.",
      "The public repository records my development work, including AI-assisted coding contributions. It is a concrete example of using AI tools to build a scientific product—not a claim to have trained a new language model.",
    ],
    implementation: [
      "A TypeScript CLI runs on Node.js 22+ and works with an Obsidian vault. Markdown remains the source of truth; SQLite provides local indexing and search.",
      "The external coding agent supplies the model runtime. The current implementation is a CLI engine, not a hosted chatbot or a built-in Obsidian chat interface.",
    ],
    evidence: [
      "Serial identifiers and templates structure projects, experiments, protocols, and reading notes.",
      "BM25 and metadata search help retrieve research context from the local vault.",
      "Atomic edits, audit logs, and changelogs make notebook operations traceable.",
      "The public code includes build and test instructions. The package identifies itself as version 0.1.0; no deployed demo or published GitHub release is claimed.",
    ],
    note: "Manual edits in Obsidian require reindexing. The CLI and its external coding-agent integration are development software; review the README before using it with research records. No independent security audit is claimed.",
    sources: [
      {
        label: "Repository & README",
        url: "https://github.com/hele211/crickNote",
      },
      {
        label: "Architecture notes",
        url: "https://github.com/hele211/crickNote/blob/main/docs/superpowers/specs/2026-06-10-agent-native-bridge-design.md",
      },
    ],
  },
  {
    slug: "mouse-balancer",
    title: "autoScale",
    category: "hardware",
    categoryLabel: "MOUSE WEIGHING & DATA ENTRY",
    shortStatus: "Bench prototype",
    status: "Bench prototype · Firmware 0.4.4",
    summary:
      "Capture a fluctuating mouse weight, review its quality, and send the result straight to the active record field.",
    intro:
      "Mouse-balancer, made concrete: an ESP32-S3 instrument and desktop companion for mouse weighing, robust capture, and keyboard-based data entry.",
    tags: ["ESP32-S3", "Bluetooth HID", "Python", "Arduino C++", "HX711"],
    visual: "visual-mouse",
    coverLabel: "autoScale",
    coverSubtitle: "Mouse weighing → record field",
    role: "Project builder & integrator · AI-assisted development",
    context: "Mouse research · Weighing & data capture",
    repository: "https://github.com/hele211/autoScale",
    repositoryLabel: "GitHub repository",
    image: {
      src: "/files/autoscale-prototype.jpg",
      alt: "autoScale breadboard prototype with ESP32-S3 board and SH1106 OLED showing the empty-pan calibration step",
      label: "ACTUAL BENCH PROTOTYPE / CALIBRATION",
    },
    visualCaption:
      "Repository bench photo: ESP32-S3 and OLED during calibration. This image shows the development hardware, not a finished enclosed scale or completed Bluetooth transfer.",
    problem: [
      "A moving mouse produces a fluctuating balance signal. The useful number has to be captured, checked, and transferred into the correct animal record without losing the operator’s place in the workflow.",
      "autoScale—my Mouse-balancer project—connects measurement with data entry. Rather than building a new animal-record system, it sends a reviewed weight to the text field or spreadsheet cell the researcher is already using.",
    ],
    contribution: [
      "I am developing and integrating this project using AI-assisted software and hardware-design workflows. My role is to connect the research need with the capture logic, device controls, and data-entry experience—not to claim sole authorship of every component.",
      "The repository records my integration of firmware 0.4.4 and bring-up documentation. Its development notes show a practical debugging cycle: decoding an ESP32 Bluetooth startup crash against the matching firmware build and correcting a missing BLE characteristic-creation step.",
    ],
    implementation: [
      "The current reported bench build uses an ESP32-S3-DevKitC-1 N16R8, a kit load cell and HX711, a SH1106 OLED, four buttons, and a buzzer. It has no battery or enclosure. Its keyboard output is Bluetooth-only; USB is used for power, flashing, and diagnostics.",
      "Arduino C++ firmware separates capture and device-state logic from hardware interfaces. A Python/Tkinter desktop route accepts serial or TCP balance readings, offers a simulator, and uses keyboard events to type the captured value.",
      "The capture algorithm uses on-pan samples and a median-based result, with uncertainty and signal-change checks. It labels results Steady, Moving, or Restless. Calibration and zero checks, result expiry, duplicate-send prevention, and partial-typing guards keep measurement and transfer as distinct steps.",
    ],
    workflow: [
      {
        title: "Select the record & tare",
        text: "The operator chooses the animal, focuses the weight field, and tares the empty container.",
      },
      {
        title: "Capture & assess",
        text: "Collect the fluctuating signal, estimate a median weight, and review the stability label.",
      },
      {
        title: "Review & send",
        text: "Send the accepted number through keyboard output. The researcher verifies the destination and saves the record.",
      },
    ],
    evidence: [
      "The repository’s 27 November 2026 status reports real-hardware calibration, BLE startup, Windows pairing and typing into Notepad, working buttons, and a working buzzer. These are documented prototype reports, not measurements independently repeated for this portfolio.",
      "Host checks rerun during the repository review passed 55 firmware scenarios with 221 checks, alongside C++/Python capture-parity checks and desktop tests. These establish software behaviour in simulation—not live-animal weighing accuracy or real-world BLE reliability.",
      "Real-animal comparison against a lab balance, zero drift, repeatability, cabinet airflow and vibration, and long-run connection behaviour remain validation work. A rechargeable, cleanable enclosure is a proposed next stage, not the current build.",
    ],
    noteLabel: "PROTOTYPE BOUNDARIES",
    note: "This is a weighing and data-entry aid—not an autonomous animal-handling machine or direct MCMS database integration. The operator must check the correct animal and destination field. No animal-accuracy or throughput improvement is claimed. GitHub access may be required to view the source repository.",
    gallery: [
      {
        src: "/files/autoscale-desktop-simulated.png",
        alt: "autoScale desktop capture and keyboard-entry test with a simulated balance and an explicitly labelled pretend MCMS weight page",
        caption:
          "Repository test screenshot: simulated balance readings and a pretend MCMS page. It demonstrates the desktop workflow, not live-animal measurements or production MCMS integration.",
      },
    ],
    sources: [
      {
        label: "Source repository",
        url: "https://github.com/hele211/autoScale",
      },
      {
        label: "Prototype status",
        url: "https://github.com/hele211/autoScale/blob/main/hardware/docs/PRODUCT_PLAN.md",
      },
      {
        label: "Firmware & checks",
        url: "https://github.com/hele211/autoScale/blob/main/hardware/firmware/README_FIRMWARE.md",
      },
    ],
  },
];
