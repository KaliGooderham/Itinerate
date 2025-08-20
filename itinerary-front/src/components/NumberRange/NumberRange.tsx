interface Props {
  budget_min: number;
  budget_max: number;
}
function NumberRange({ budget_min, budget_max }: Props) {
  return (
    <div>
      NUMBER RANGE: {budget_min}-{budget_max}
    </div>
  );
}

export default NumberRange;
