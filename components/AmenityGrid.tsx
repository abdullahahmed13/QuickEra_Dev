import type { Locale } from "@/lib/locale";
import type { L } from "@/lib/projects";
import Icon from "./Icon";

const icons = ["building", "shield", "lift", "snow", "wifi", "sofa", "leaf", "settings", "pin", "check"];

export default function AmenityGrid({ items, locale }: { items: L[]; locale: Locale }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, idx) => (
        <li key={item[locale]} className="flex items-start gap-3 border border-ink/15 bg-beige/80 p-4">
          <Icon name={icons[idx % icons.length]} className="mt-0.5 h-5 w-5 shrink-0 text-olive" />
          <span className="text-[0.9rem] text-ink/80">{item[locale]}</span>
        </li>
      ))}
    </ul>
  );
}
