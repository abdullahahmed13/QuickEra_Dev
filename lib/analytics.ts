export type AnalyticsEvent =
  | "enquire_submit"
  | "register_submit"
  | "brochure_download"
  | "whatsapp_click"
  | "call_click";

type Props = {
  project?: string;
  locale?: string;
  [key: string]: string | number | undefined;
};

/**
 * Placeholder analytics wrapper.
 * TODO: plug in GA4 / Meta Pixel / server-side CEQUENS or similar.
 */
export function track(event: AnalyticsEvent, props: Props = {}) {
  if (typeof window === "undefined") return;
  // eslint-disable-next-line no-console
  console.info("[analytics]", event, props);
}
