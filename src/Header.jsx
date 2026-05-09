import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBell,
  faMicrophone,
  faPlus,
  faSearch,
  faBars,
  faUserCircle,
} from "@fortawesome/free-solid-svg-icons";
import { faYoutube } from "@fortawesome/free-brands-svg-icons";

export default function Header({ toggleSidebar, onSearch }) {
  const [input, setInput] = useState("")
  const handleSearch = () => {
    if(input.trim()){
      onSearch(input);
    }
  };
  return (
    <header className="flex items-center justify-between px-4 py-2 shadow-sm">
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="hidden sm:block text-xl"
        >
          <FontAwesomeIcon icon={faBars} />
        </button>
        <div className="flex items-center gap-2">
           <FontAwesomeIcon icon={faYoutube} className='text-red-600 text-3xl font-bold rounded-md' />
        <span className="font-bold text-lg">YouTube</span>
        </div>
      </div>
      <div className="hidden md:flex items-center flex-1 max-w-xl mx-4">
        <div className="flex w-full border border-gray-300 rounded-full overflow-hidden">
          <input
            type="text"
            placeholder="Search"
            className="flex-1 px-4 py-1 outline-none"
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button className="px-4 bg-gray-100" onClick={handleSearch}>
            <FontAwesomeIcon icon={faSearch} />
          </button>
        </div>
        <button className="ml-2 p-2 rounded-full bg-gray-100 hover:bg-gray-200">
          <FontAwesomeIcon icon={faMicrophone} />
        </button>
      </div>

      <div className="flex items-center gap-3">
        <button className="md:hidden text-lg">
          <FontAwesomeIcon icon={faSearch} />
        </button>

        <button className="md:hidden text-lg">
          <FontAwesomeIcon icon={faMicrophone} />
        </button>

        <button className="hidden md:flex items-center gap-2 px-3 py-1 bg-gray-100 rounded-full hover:bg-gray-200">
          <FontAwesomeIcon icon={faPlus} />
          <span className="text-sm">Create</span>
        </button>
        <button className="text-lg">
          <FontAwesomeIcon icon={faBell} />
        </button>
        <FontAwesomeIcon icon={faUserCircle} className="text-2xl" />
      </div>
    </header>
  );
}

