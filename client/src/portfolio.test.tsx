import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { Router } from "wouter";
import App from "./App";
import { projects } from "./data/projects";
import { profile, publications } from "./data/profile";

const render = (route: string) =>
  renderToStaticMarkup(
    <Router ssrPath={route}>
      <App />
    </Router>
  );

describe("Le He portfolio", () => {
  it("renders a text-only homepage: who, research, building and papers", () => {
    const html = render("/");
    // No images on the main page.
    expect(html).not.toContain("<img");
    for (const text of [
      "Le He, PhD",
      "a scientist at the Francis Crick Institute in London",
      "immune system shapes our brain and behaviour",
      "tools for science",
      "NMDAR",
      "My Crick profile",
      "cRICKnote",
    ])
      expect(html).toContain(text);
    expect(html).not.toContain("postdoctoral researcher");
    expect(html).not.toContain("neuroimmunologist");
    expect(html).not.toContain("immunophenotyping");
    const research = html.slice(html.indexOf('id="research"'), html.indexOf('id="building"'));
    expect(research).not.toContain("clozapine");
    for (const id of ["research", "building", "papers", "blog"])
      expect(html).toContain(`id="${id}"`);
    // One page: a single column with four labelled sections.
    expect(html.match(/<main /g)).toHaveLength(1);
    expect(html).toContain('class="shell home-list"');
    expect(html.match(/class="home-row"/g)).toHaveLength(4);
    expect(html.match(/class="home-row-label"/g)).toHaveLength(4);
  });

  it("lists every project and publication on the homepage", () => {
    const html = render("/");
    for (const project of projects) {
      expect(html).toContain(`href="/building/${project.slug}"`);
      expect(html).toContain(project.title);
    }
    for (const pub of publications) {
      expect(html).toContain(pub.title);
      expect(html).toContain(pub.url);
    }
  });

  it("puts Blog before Building in the navigation, with accessible mobile menu controls", () => {
    const html = render("/");
    const blog = html.indexOf('href="/blog"');
    const building = html.indexOf('href="/building"');
    expect(blog).toBeGreaterThan(-1);
    expect(building).toBeGreaterThan(blog);
    expect(html).toContain('aria-label="Open menu"');
    expect(html).toContain('aria-expanded="false"');
    expect(html).not.toContain('aria-label="Filter projects"');
  });

  it("removes the large contact block and email; ends pages with small links", () => {
    for (const route of ["/", "/building", "/building/lnp-instrumentation", "/blog"]) {
      const html = render(route);
      expect(html).not.toContain("Let’s build better");
      expect(html).not.toMatch(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i);
      expect(html).not.toContain("Get in touch");
      for (const href of [profile.github, profile.linkedin, profile.orcid, profile.cv])
        expect(html).toContain(href);
      expect(html).toContain("Download CV");
    }
  });

  it("renders a text-only Building index listing all projects", () => {
    const html = render("/building");
    expect(html).toContain("Tools <em>for the bench.</em>");
    for (const project of projects) {
      expect(html).toContain(`href="/building/${project.slug}"`);
      expect(html).toContain(project.tags[0]);
    }
  });

  it("renders distinct case studies under /building for all three projects", () => {
    for (const project of projects) {
      const html = render(`/building/${project.slug}`);
      expect(html).toContain(project.title);
      expect(html).toContain("My contribution");
      expect(html).toContain("Status &amp; evidence");
      expect(html).toContain(project.status.replaceAll("&", "&amp;"));
      if (project.repository) expect(html).toContain(project.repository);
    }
  });

  it("links the supplied repositories without inventing verified hardware performance", () => {
    const hardware = projects.filter(
      project => project.category === "hardware"
    );
    expect(hardware).toHaveLength(2);
    expect(
      projects.find(project => project.slug === "lnp-instrumentation")
        ?.repository
    ).toBe("https://github.com/hele211/esp32-lnp-mixer");
    expect(
      projects.find(project => project.slug === "mouse-balancer")?.repository
    ).toBe("https://github.com/hele211/autoScale");
    expect(
      projects.find(project => project.slug === "cricknote")?.repository
    ).toBe("https://github.com/hele211/crickNote");
  });

  it("shows autoScale's real prototype and labels simulated data and validation limits", () => {
    const html = render("/building/mouse-balancer");
    for (const text of [
      "ESP32-S3",
      "HX711",
      "Bluetooth-only",
      "simulated balance",
      "pretend MCMS",
      "No animal-accuracy or throughput improvement is claimed",
      "GitHub access may be required",
    ])
      expect(html).toContain(text);
    expect(html).toContain("autoscale-prototype.jpg");
    expect(html).toContain("Review &amp; send");
  });

  it("imports the public esp32-lnp-mixer repository without claiming a validated machine", () => {
    const html = render("/building/lnp-instrumentation");
    for (const text of [
      "two-channel syringe pump",
      "CNC Shield V3",
      "A4988",
      "LittleFS",
      "acceptance testing on the machine",
      "no endstops",
      "GPL-3.0",
      "https://github.com/hele211/esp32-lnp-mixer",
      "docs/BUILD_GUIDE.md",
      "lnp-mixer-demo.mp4",
    ])
      expect(html).toContain(text);
    expect(html).toContain("lnp-cad-assembly.png");
    expect(html).toContain("lnp-demo.webp");
    expect(html).not.toContain("github.com/hele211/ESP32");
  });

  it("labels the 2026 research as a non-peer-reviewed preprint", () => {
    const html = render("/");
    expect(publications[0].status).toBe("Preprint · not peer reviewed");
    expect(html).toContain("Preprint, not peer reviewed");
    expect(html).not.toContain("under review at Nature");
  });

  it("lists the 2022 SGPL1 paper with last authorship and the 2022 PLOS Pathogens paper", () => {
    const html = render("/");
    const sgpl1 = publications.find(pub => pub.title.includes("Sgpl1"));
    const plos = publications.find(pub => pub.title.includes("schistosome"));
    expect(sgpl1?.year).toBe("2022");
    expect(sgpl1?.role).toBe("Last author");
    expect(sgpl1?.url).toBe("https://doi.org/10.3389/fimmu.2022.728455");
    expect(plos?.year).toBe("2022");
    expect(plos?.url).toBe("https://doi.org/10.1371/journal.ppat.1010596");
    expect(publications).toHaveLength(5);
    expect(html).toContain("Front. Immunol. · Last author");
    expect(html).toContain("PLOS Pathog.");
  });

  it("omits the private address, phone number, and Moderna-specific statements", () => {
    const html = render("/");
    for (const text of [
      "Clarendon",
      "NW1 1PL",
      "7491",
      "999370",
      "Moderna",
      "Notice period",
    ])
      expect(html).not.toContain(text);
    expect(html).toContain(profile.cv);
    expect(html).toContain(profile.linkedin);
    expect(html).toContain(profile.orcid);
  });

  it("renders a useful not-found state for unknown projects and posts", () => {
    expect(render("/building/not-real")).toContain("This page isn’t here.");
    expect(render("/blog/not-real")).toContain("This page isn’t here.");
  });
});
