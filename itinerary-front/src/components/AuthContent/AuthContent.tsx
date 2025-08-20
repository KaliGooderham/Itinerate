import {
  createContext,
  useState,
  ReactNode,
  useContext,
  useEffect,
} from "react";
import api from "../../api";
import { useNavigate } from "react-router-dom";
// TODO: INTRODUCT CONSISTENT STATES / LOCAL STORAGE / REDUX STUFF for state management
// same as "Props" in the other components I used
// There is a 'user' which must be a 'string' or 'null'
// There is a 'login' which takes in a function with a username as a string as a parameter and returns nothing
// there is a 'logout' function which returns nothing and takes no parameters
interface AuthContextType {
  user: string | null;
  user_id: number | null;
  login: (username: string, user_id: number) => void;
  logout: () => void;
}

// TODO: This must get used at some point to get personal information from user
interface UserPersonalInformation {
  first_name: string | null;
  last_name: string | null;
  email_address: string | null;
  // this will be a regex or built-in if exists
  phone_number: number | null;
  // must be validated by maps
  home_address: string | null;
  home_city: string | null;
  home_state: string | null;
  home_zip_code: string | null;
  date_of_brith: string | null;
}

// what exactly does 'createContext' mean?
// this is creating an instance of createContext and the type will be either AuthContextType (which is the interface) or und (does this
// mean that it is null? this is the word used for interfaces which are empty? what is null vs. undefined?)
// createContent creates a global state which anyone can access
// this holds the user authentication state
const AuthContext = createContext<AuthContextType | undefined>(undefined);
// extracts children from the agrument (also known as object deconstructing)
// ensures that 'children' is of type ReactNode (anything which React can render, such as strings, numbers, JSX elements, null/und)
// if AuthProvider were to wrap <App />, then app would have access to user, login, and logout, since <App /> is the child -
// this would extend to child elements of <App /> as well
const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<string | null>(null);
  const [user_id, setUserId] = useState<number | null>(null);

  // to be used later...
  const [user_personal_information, setUserPersonalInformation] = useState();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedUserId = localStorage.getItem("user_id");
    if (storedUserId && storedUser) {
      setUser(JSON.parse(storedUser));
      setUserId(JSON.parse(storedUserId));
    }
  }, []);

  const login = (username: string, user_id: number) => {
    setUser(username);
    setUserId(user_id);
    localStorage.setItem("user", JSON.stringify(username));
    localStorage.setItem("user_id", JSON.stringify(user_id));
  };
  const logout = () => {
    setUser(null);
    // clear cookies for user_id and username
    api.post("/logout");
    localStorage.removeItem("user");
    localStorage.removeItem("user_id");
  };
  // wrapping the child components, making it so that user, login, and logout are available to them (AuthContext.Provider)
  return (
    <AuthContext.Provider value={{ user, user_id, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};

export { AuthProvider, useAuth };
export default AuthProvider;
