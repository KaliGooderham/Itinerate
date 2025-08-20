interface Props {
  date_label?: string;
  id_label?: string;
  value?: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}
function DateInput({ date_label, id_label, value, onChange }: Props) {
  return (
    <div>
      <label htmlFor={id_label} id={id_label}>
        {date_label}
      </label>
      <input type="date" value={value} onChange={onChange} required />
    </div>
  );
}

export default DateInput;
