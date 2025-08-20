import React from "react";
import { useAuth } from "../AuthContent/AuthContent";
import { useState, useEffect, useRef } from "react";
import ThemeSwitch from "../ThemeChange/ThemeSwitch";

function MenuDropdown() {
  const { logout } = useAuth();
  const is_mounted = useRef(false);
  const [show_menu, setShowMenu] = useState<boolean>(false);
  const change_menu_state = () => {
    setShowMenu(!show_menu);
  };

  useEffect(() => {
    if (is_mounted.current) {
      console.log(`menu state: ${show_menu}`);
      const dropdown_menu = document.getElementById("menu_dropdown_content");
      if (show_menu) {
        dropdown_menu?.classList.remove("display_none");
        dropdown_menu?.classList.add("display_block");
      } else {
        dropdown_menu?.classList.remove("display_block");
        dropdown_menu?.classList.add("display_none");
      }
    } else {
      is_mounted.current = true;
      console.log("first mount");
    }
  }, [show_menu]);

  return (
    <div className="dropdown">
      <button id="main-menu-button" onClick={change_menu_state}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          height="24px"
          viewBox="0 -960 960 960"
          width="24px"
          // fill="#e3e3e3"
          id="menu_svg"
        >
          <path d="M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z" />
        </svg>
      </button>
      <div id="menu_dropdown_content" className="display_none">
        <li>
          <ThemeSwitch />
        </li>
        <li>
          <button id="signout" onClick={logout}>
            Sign Out
          </button>
        </li>
      </div>
    </div>
  );
}

export default MenuDropdown;
