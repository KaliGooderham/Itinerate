interface Props {
  value: number;
  onChange: (Event: React.ChangeEvent<HTMLInputElement>) => void;
}
function DollarInput({ value, onChange }: Props) {
  return <div>{value}</div>;
}

export default DollarInput;
