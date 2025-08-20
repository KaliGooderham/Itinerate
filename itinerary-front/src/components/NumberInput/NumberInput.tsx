interface Props {
  value?: number;
  onChange: (Event: React.ChangeEvent<HTMLInputElement>) => void;
  min_value?: number;
  max_value?: number;
  two_decimal_places?: boolean;
  placeholder?: string;
}

function NumberInput({
  value,
  onChange,
  min_value,
  max_value,
  two_decimal_places,
  placeholder,
}: Props) {
  return (
    <div>
      {two_decimal_places ? (
        <input
          type="number"
          min={min_value}
          max={max_value}
          value={value}
          onChange={onChange}
          step=".01"
          placeholder={placeholder}
          required
          className="rounded-border"
        />
      ) : (
        <input
          type="number"
          min={min_value}
          max={max_value}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="rounded-border"
        />
      )}
    </div>
  );
}

export default NumberInput;
