type Props = {
  value: string;
  onChange?: (val: string) => void;
  placeholder: string;
  readOnly?: boolean;
};

export function TranscriptBox({
  value,
  onChange,
  placeholder,
  readOnly,
}: Props) {
  return (
    <textarea
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      readOnly={readOnly}
      className={`p-3 rounded border border-gray-300 h-32 resize-none sm:w-full sm:h-44 md:h-56 ${
        readOnly ? "bg-gray-100" : ""
      }`}
    />
  );
}
