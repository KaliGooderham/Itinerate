interface Props {
  input_id: string;
  input_name: string;
  input_value: string;
  label_htmlfor: string;
  label_inside: string;
  checked: boolean;
  onChange: (Event: React.ChangeEvent<HTMLInputElement>) => void;
  div_classname?: string;
  input_classname?: string;
  label_classname?: string;
}
function Checkbox({
  input_id,
  input_name,
  input_value,
  label_htmlfor,
  label_inside,
  checked,
  onChange,
  div_classname,
  input_classname,
  label_classname,
}: Props) {
  return (
    <div className={div_classname}>
      <input
        type="checkbox"
        id={input_id}
        name={input_name}
        value={input_value}
        checked={checked}
        onChange={onChange}
        className={input_classname}
      />
      <label htmlFor={label_htmlfor} className={label_classname}>
        {label_inside}
      </label>
    </div>
  );
}

export default Checkbox;
