import { useEffect } from "react";

export const homeTitle = "Le He — Scientist & Builder";
export const homeDescription =
  "Le He, PhD — scientist at the Francis Crick Institute in London, studying how the immune system shapes our brain and behaviour and building tools for science.";

export function usePageMetadata(title: string, description: string) {
  useEffect(() => {
    document.title = title;
    const fields = [
      ['meta[name="description"]', description],
      ['meta[property="og:title"]', title],
      ['meta[property="og:description"]', description],
      ['meta[name="twitter:title"]', title],
      ['meta[name="twitter:description"]', description],
    ];
    for (const [selector, content] of fields)
      document.querySelector(selector)?.setAttribute("content", content);
  }, [title, description]);
}
