import { useNavigate } from "react-router-dom";

/**
 * Description
 * `NavigationButton` makes it easy for simple navigation to other endpoints.
 * It is of type 'button', so if a user wants to submit a form, this is not the right component.
 *
 * Props
 * - text: string of what the button is going to display
 * - navigate: string of the endpoint the user wants to navigate to
 *
 * Example Usage
 * <NavigationButton text="Go To Flights" endpoint="/flights"/>
 */

interface Props {
  text: string;
  endpoint: string;
  params?: any;
  className?: string;
}
function NavigationButton({ text, endpoint, params, className }: Props) {
  const navigate = useNavigate();
  const handleNavigation = () => {
    params ? navigate(endpoint, { state: params }) : navigate(endpoint);
  };
  return (
    <button onClick={handleNavigation} type="button" className={className}>
      {text}
    </button>
  );
}

export default NavigationButton;
