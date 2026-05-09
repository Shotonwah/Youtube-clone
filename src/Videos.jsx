import React, { useEffect, useState } from "react";

export default function Videos({ searchQuery, onSelectVideo }) {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY; 
  
  useEffect(() => {
    async function fetchVideos() {
      setLoading(true);
      try {
        const res = await fetch(
          `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${searchQuery}&type=video&maxResults=20&key=${API_KEY}`
        );
        const data = await res.json();
        setVideos(data.items || []);
      } catch (error) {
        console.error("Error fetching Videos:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchVideos();
  }, [searchQuery]);

  if (loading) {
    return <p className="p-4">Loading videos...</p>;
  }

  return (
    <section className="px-2 sm:px-4 md:px-6">
      <div className="
        grid gap-4
        grid-cols-1
        sm:grid-cols-2
        md:grid-cols-2
        lg:grid-cols-3
        xl:grid-cols-4
      ">
        {videos
        .filter((video) => video.id.videoId)
        .map((video) => (
          <div
            key={video.id.videoId}
            onClick={() => onSelectVideo(video)}
            className="cursor-pointer hover:scale-105 transition duration-200"
          >
            <div className="w-full aspect-video bg-gray-200 rounded-lg overflow-hidden">
              <img
              src={video.snippet.thumbnails.medium.url}
              alt={video.snippet.title}
              className="w-full rounded-lg"
            />

            <div className="mt-2 flex gap-2">
              <img
                src={video.snippet.thumbnails.default.url}
                alt=""
                className="w-8 h-8 rounded-full"
              />

              <div>
                <h3 className="text-sm font-semibold line-clamp-2">
                  {video.snippet.title}
                </h3>
                <p className="text-xs text-gray-500">
                  {video.snippet.channelTitle}
                </p>
              </div>
            </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

