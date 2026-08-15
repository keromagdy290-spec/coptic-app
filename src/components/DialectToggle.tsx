import type { Dialect } from "../data/types";

const options: { value: Dialect; label: string }[] = [
  { value: "both", label: "الاتنين" },
  { value: "bohairic", label: "بحيري" },
  { value: "sahidic", label: "صعيدي" },
];

export function DialectToggle({
  value,
  onChange,
}: {
  value: Dialect;
  onChange: (d: Dialect) => void;
}) {
  return (
    <div className="inline-flex rounded-full border border-stone-300 bg-white p-1 text-sm">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={`rounded-full px-4 py-1.5 transition-colors ${
            value === opt.value
              ? "bg-amber-700 text-white"
              : "text-stone-600 hover:bg-stone-100"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
