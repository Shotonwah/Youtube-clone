import React, { useState } from "react";

export default function NavBar({ onCategorySelect }) {
  const [active, setActive] = useState("All");

  const navigation = [
    "All", "Music", "Gaming", "News", "Design", "Nollywood",
    "Live", "Telenovelas", "Programming", "Sketch Comedy",
    "Arts", "Presentation", "Recently Uploaded",
    "Watched", "Posts", "New to you"
  ];  
   const handleClick = (item) => {
    setActive(item);
    onCategorySelect(item);
  };
  return (
    <div className="sticky top-14 z-40 bg-white">
      <div className="flex gap-3 lg:ml-60 sm:ml-0 px-4 py-2 overflow-x-auto scrollbar-hide">

        {navigation.map((item) => (
          <button
            key={item}
            onClick={() => handleClick(item)}
            className={`
              text-sm px-3 py-1 rounded-lg whitespace-nowrap transition
              ${active === item
                ? "bg-black text-white"
                : "bg-gray-100 hover:bg-gray-200"}
            `}
          >
            {item}
          </button>
        ))}

      </div>
    </div>
  );
}

