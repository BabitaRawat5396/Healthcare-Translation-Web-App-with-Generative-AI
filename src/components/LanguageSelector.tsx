type Props = {
  value: string;
  onChange: (val: string) => void;
  options: { code: string; name: string }[];
  placeholder?: string;
};

export function LanguageSelector({
  value,
  onChange,
  options,
  placeholder,
}: Props) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="p-3 rounded border border-gray-300 sm:w-full sm:h-14"
    >
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((opt) => (
        <option key={opt.code} value={opt.code}>
          {opt.name}
        </option>
      ))}
    </select>
  );
}
