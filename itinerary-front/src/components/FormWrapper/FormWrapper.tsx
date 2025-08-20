import { ReactNode } from "react";

type Props = {
  title: string;
  children: ReactNode;
};
function FormWrapper({ title, children }: Props) {
  return (
    <div className="formwrapper total_width">
      <h2>{title}</h2>
      <div className="text_align_center">{children}</div>
    </div>
  );
}

export default FormWrapper;
