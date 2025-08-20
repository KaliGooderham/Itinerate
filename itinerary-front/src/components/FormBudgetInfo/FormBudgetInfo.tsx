import NumberInput from "../NumberInput/NumberInput";
interface Props {
  budget_min: number;
  setBudgetMin: React.Dispatch<React.SetStateAction<number>>;
  budget_max: number;
  setBudgetMax: React.Dispatch<React.SetStateAction<number>>;
}
function FormBudgetInfo({
  budget_min,
  budget_max,
  setBudgetMin,
  setBudgetMax,
}: Props) {
  return (
    <div>
      Minimum $
      <NumberInput
        value={budget_min}
        onChange={(e) => setBudgetMin(e.target.valueAsNumber)}
        min_value={0}
      />
      Maximum $
      <NumberInput
        value={budget_max}
        onChange={(e) => setBudgetMax(e.target.valueAsNumber)}
        min_value={0}
      />
    </div>
  );
}

export default FormBudgetInfo;
