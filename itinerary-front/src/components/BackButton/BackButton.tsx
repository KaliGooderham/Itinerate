import React from "react";
import { useNavigate } from "react-router-dom";
interface Props {
  text: string;
  className?: string;
}
function BackButton({ text, className }: Props) {
  const navigate = useNavigate();
  className = `button back_button ${className}`;
  return (
    <button
      onClick={() => {
        navigate(-1);
      }}
      className={className}
    >
      {text}
    </button>
  );
}

export default BackButton;
