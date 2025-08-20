interface Props {
  children: string;
  // function with no params that returns void
  btnClick: () => void;
  // color is optional; can only set to primary, secondary, or danger
  color?: "primary" | "secondary" | "danger";
}

const Button = ({ children, btnClick, color = "primary" }: Props) => {
  return (
    <button type="button" className={"btn btn-" + color} onClick={btnClick}>
      {children}
    </button>
  );
};

export default Button;
