import React, { useEffect, useState } from "react";

export default function Videos() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_KEY = "05e9b405a5398b9e5fe7275c40bfbc7f";

  useEffect(() => {
    async function fetchVideos() {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`
        );
        const data = await res.json();
        setVideos(data.results);
      } catch (error) {
        console.error("Error fetching Videos:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchVideos();
  }, []);

  if (loading) {
    return <p className="p-4">Loading videos...</p>;
  }

  return (
    <section className="px-2 sm:px-4 md:px-6">
      <div className="
        grid gap-4
        grid-cols-1
        sm:grid-cols-2
        md:grid-cols-3
        lg:grid-cols-4
        xl:grid-cols-5
      ">
        {videos.map((movie) => (
          <div
            key={movie.id}
            className="cursor-pointer hover:scale-105 transition duration-200"
          >
            <div className="w-full aspect-video bg-gray-200 rounded-lg overflow-hidden">
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.backdrop_path}`}
                alt={movie.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex gap-3 mt-2">
              <div>
                <h3 className="font-semibold text-sm line-clamp-2">
                  {movie.title}
                </h3>

                <p className="text-xs text-gray-600">
                  Movie Channel
                </p>

                <p className="text-xs text-gray-500">
                  {movie.vote_average}M views • {movie.release_date}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

