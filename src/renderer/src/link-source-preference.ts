// MyBot: a link that the user opens never gets upstream's "utm_source=openbot" tag, so there is no switch for it.
export const linkSourceShown = (): boolean => false;

export function chatLinkAddress(url: string): string {
  return url;
}
