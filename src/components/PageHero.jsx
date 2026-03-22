export default function PageHero({ title }) {
  return (
    <div className="relative h-[40vh]">
      <img
        src="https://images.unsplash.com/photo-1581093458791-9d09e6c3d4c3"
        className="w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
        <div className="backdrop-blur-md bg-white/10 px-10 py-6 rounded-xl text-white">
          <h1 className="text-3xl font-bold">{title}</h1>
        </div>
      </div>
    </div>
  );
}