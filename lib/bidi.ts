/**
 * Wrap Latin/numeric values in a left-to-right isolate so phone numbers and
 * country codes keep their intended order inside RTL paragraphs.
 */
export function ltrIsolate(value: string) {
  return `\u2066${value}\u2069`;
}
