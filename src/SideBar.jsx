import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars, faHouse, faFilm, faTv, faUser,
  faClockRotateLeft, faVideo, faClock,
  faThumbsUp, faDownload, faMusic, faGamepad,
  faNewspaper, faTrophy, faArrowAltCircleUp,
  faPlay, faChild, faGear, faFlag,
  faCircleQuestion, faCommentDots
} from "@fortawesome/free-solid-svg-icons";

export default function SideBar({ isOpen }) {
  return (
    <aside
      className={`
        hidden sm:flex flex-col
        ${isOpen ? "w-56" : "w-20"}
        transition-all duration-300
        h-screen sticky top-0 bg-white 
      `}
    >

      <nav className="mt-30 flex-1 overflow-y-auto px-2 py-2 space-y-1">
        <SidebarItem icon={faHouse} text="Home" isOpen={isOpen} active />
        <SidebarItem icon={faFilm} text="Shorts" isOpen={isOpen} />
        <SidebarItem icon={faTv} text="Subscriptions" isOpen={isOpen} />

        <hr className="my-2" />

        <SidebarItem icon={faUser} text="You" isOpen={isOpen} />

        {isOpen && (
          <>
            <SidebarItem icon={faClockRotateLeft} text="History" isOpen />
            <SidebarItem icon={faVideo} text="Playlist" isOpen />
            <SidebarItem icon={faClock} text="Watch Later" isOpen />
            <SidebarItem icon={faThumbsUp} text="Liked Videos" isOpen />
            <SidebarItem icon={faDownload} text="Downloads" isOpen />

            <hr className="my-2" />

            <p className="px-3 text-sm font-semibold">Explore</p>

            <SidebarItem icon={faMusic} text="Music" isOpen />
            <SidebarItem icon={faGamepad} text="Gaming" isOpen />
            <SidebarItem icon={faNewspaper} text="News" isOpen />
            <SidebarItem icon={faTrophy} text="Sport" isOpen />

            <SidebarItem icon={faArrowAltCircleUp} text="Show Fewer" isOpen />

            <hr className="my-2" />

            <p className="px-3 text-sm font-semibold">More from YouTube</p>

            <SidebarItem icon={faPlay} text="YouTube Premium" isOpen red />
            <SidebarItem icon={faMusic} text="YouTube Music" isOpen red />
            <SidebarItem icon={faChild} text="YouTube Kids" isOpen red/>

            <hr className="my-2" />

            <SidebarItem icon={faGear} text="Settings" isOpen />
            <SidebarItem icon={faFlag} text="Report History" isOpen />
            <SidebarItem icon={faCircleQuestion} text="Help" isOpen />
            <SidebarItem icon={faCommentDots} text="Feedback" isOpen />
          </>
        )}
      </nav>
    </aside>
  );
}

function SidebarItem({ icon, text, isOpen, active, red}) {
  return (
    <div
      className={`
        flex items-center gap-4 px-3 py-2 rounded-lg cursor-pointer
        hover:bg-gray-100
        ${active ? "bg-gray-200 font-semibold" : ""}
        ${!isOpen ? "justify-center" : ""}
      `}
    >
      <FontAwesomeIcon
        icon={icon}
        className={`text-lg ${red ? "text-red-600" : ""}`}
      />
      {isOpen && <span className="text-sm">{text}</span>}
    </div>
  );
}
