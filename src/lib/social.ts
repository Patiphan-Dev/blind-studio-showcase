import type { SiteSettings } from "@/types/domain";

export type SocialNetwork = "facebook" | "instagram";

export interface SocialLink {
  network: SocialNetwork;
  label: string;
  href: string;
}

/** Social profiles that are actually set — empty settings are hidden, never rendered as dead links. */
export function getSocialLinks(s: SiteSettings): SocialLink[] {
  const candidates: SocialLink[] = [
    { network: "facebook", label: "Facebook", href: s.facebook_url },
    { network: "instagram", label: "Instagram", href: s.instagram_url },
  ];
  return candidates.filter((link) => /^https?:\/\/[^/]+\/.+/.test(link.href.trim()));
}

/** `tel:` href from a display phone number such as "086-417-2593". */
export function phoneHref(phone: string): string {
  return `tel:${phone.replace(/[^0-9+]/g, "")}`;
}
