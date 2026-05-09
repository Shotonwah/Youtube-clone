import React, { useState } from 'react'
import './App.css'

import SideBar from './SideBar'
import Header from './Header';
import NavBar from './NavBar';
import Videos from './Videos';
import MobileNav from './MobileNav';
import VideoPlayer from './Videoplayer';
function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [searchQuery, setSearchQuery] =  useState('trending')
  const [selectedVideo, setSelectedVideo] = useState(null)
  return (
    <div className="flex h-screen overflow-hidden bg-white">
      <SideBar isOpen={isSidebarOpen} />
      <div className="flex-1 flex flex-col">
        <div className="fixed top-0 left-0 right-0 z-50 bg-white">
          <Header toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}  onSearch={setSearchQuery}/>
          <NavBar />
        </div>
        <div className='flex-1 pt-28 p-4 overflow-y-auto mt-5 pb-16 px-2 sm:px-4 md:px-6'>
            {selectedVideo ? (
              <VideoPlayer 
              video={selectedVideo}
              onBack={() => setSelectedVideo(null)}/>
            ) : ( 
              <Videos 
              searchQuery={searchQuery}
              onSelectVideo={setSelectedVideo}/>
            )}
        </div>
        {/* <div
          className="
            flex-1 overflow-y-auto mt-5
            pt-24
            pb-16  
            px-2 sm:px-4 md:px-6
          "
        >
          <Videos />
        </div> */}

      </div>

      <MobileNav />

    </div>
  )
}

export default App
