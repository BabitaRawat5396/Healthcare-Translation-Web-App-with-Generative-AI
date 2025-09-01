type Props = {
  onClick: () => void;
  children: React.ReactNode;
};

export function ActionButton({ onClick, children }: Props) {
  return (
    <button
      onClick={onClick}
      className="bg-blue-500 text-white p-3 rounded w-full cursor-pointer"
    >
      {children}
    </button>
  );
}
