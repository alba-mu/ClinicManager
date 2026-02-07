interface Props {
  value: string;
  onChange: (v: string) => void;
}

export default function FilterInput({ value, onChange }: Props) {
  return (
    <input
      className="form-control my-3"
      placeholder="Filtrar per nom, usuari o DNI..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
