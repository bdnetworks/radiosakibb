export default function AudioPlayer() {
  return (
    <div className="mb-8 rounded-lg bg-gray-800 p-4 shadow-lg">
      <h2 className="mb-2 text-center font-bold text-white font-headline">Listen Live</h2>
      <audio
        controls
        className="w-full"
        // Placeholder audio stream
        src="https://stream.radiosakib.net/8000/stream"
      >
        Your browser does not support the audio element.
      </audio>
    </div>
  );
}
