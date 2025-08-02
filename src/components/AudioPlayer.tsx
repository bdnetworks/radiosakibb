export default function AudioPlayer() {
  return (
    <div className="mb-8 rounded-lg border-2 border-primary/50 bg-black/50 p-4 shadow-lg shadow-primary/20 backdrop-blur-sm">
      <h2 className="mb-2 text-center text-lg font-bold text-primary-foreground font-headline">Listen Live</h2>
      <audio
        controls
        className="w-full"
        src="https://stream.radiosakib.net/8000/stream"
      >
        Your browser does not support the audio element.
      </audio>
    </div>
  );
}
