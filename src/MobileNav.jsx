import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faFilm,
  faTv,
  faUser,
  faPlus
} from "@fortawesome/free-solid-svg-icons";

export default function MobileNav() {
  return (
    <div className="
      fixed bottom-0 left-0 w-full
      flex justify-around items-center
      py-2 bg-white z-50
      sm:hidden
    ">

      <NavItem icon={faHouse} text="Home" active />
      <NavItem icon={faFilm} text="Shorts" />
      <NavItem icon={faPlus} />
      <NavItem icon={faTv} text="Subscriptions" />
      <NavItem icon={faUser} text="You" />

    </div>
  );
}

function NavItem({ icon, text, active }) {
  const isPlus = icon === faPlus;

  return (
    <div className="flex flex-col items-center text-xs cursor-pointer">

      <div
        className={`
          ${isPlus ? "bg-gray-200 rounded-full w-10 h-10 flex items-center justify-center" : ""}
        `}
      >
        <FontAwesomeIcon
          icon={icon}
          className={`
            text-lg
            ${active ? "text-black" : "text-gray-500"}
            ${isPlus ? "text-black text-xl" : ""}
          `}
        />
      </div>
      {text && (
        <span className={active ? "font-semibold" : ""}>
          {text}
        </span>
      )}
    </div>
  )
};