export default function VideoPlayer({ video, onBack }) {
  if (!video) return null
  const videoId = video.id.videoId;

  return (
    <div className="max-w-5xl mx-auto">
      
      <button
        onClick={onBack}
        className="mb-4 text-xl text-black"
      >
        ← Back
      </button>

      <iframe
        className="w-full h-100 md:h-125 rounded-lg aspect-video"
        src={`https://www.youtube.com/embed/${videoId}`}
        title={video.snippet.title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />

      <h2 className="mt-4 text-lg font-semibold">
        {video.snippet.title}
      </h2>

      <p className="text-sm text-gray-500">
        {video.snippet.channelTitle}
      </p>

    </div>
  );
}