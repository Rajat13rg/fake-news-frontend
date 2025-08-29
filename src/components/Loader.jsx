const Loader = () => (
  <div className="flex flex-col justify-center items-center mt-12 space-y-3">
    <div className="relative flex items-center justify-center">
      <div className="absolute h-16 w-16 animate-spin rounded-full border-4 border-dashed border-blue-500"></div>
      <div className="absolute h-12 w-12 animate-ping rounded-full bg-blue-400 opacity-75"></div>
    </div>
    <p className="mt-4 text-blue-400 font-medium tracking-wider">
      AI is thinking...
    </p>
  </div>
);

export default Loader;