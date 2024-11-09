"user client";

export default function Front() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-blue-50 p-4 sm:p-8">
      <video
        src="/videoBg.mp4"
        autoPlay
        loop
        muted
        className="absolute inset-0 w-full h-full object-cover"
      />

    <div className="relative z-10 text-center">
        <h1 className="text-4xl font-bold text-white mb-4">Welcome to Team_Gojo_Sensei</h1>
        <p className="text-lg text-white">We are glad to have you here. Enjoy your stay!</p>
    </div>
    </div>
  );
}
