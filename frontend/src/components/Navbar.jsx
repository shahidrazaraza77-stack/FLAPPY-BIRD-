export default function Navbar() {
  return (
    <nav className="w-full bg-gray-800/80 backdrop-blur-sm border-b border-gray-700 px-6 py-3 flex items-center justify-between z-50">
      <div className="flex items-center gap-2">
        <span className="text-yellow-400 text-xl">&#x1F426;</span>
        <span className="text-white font-bold text-lg tracking-wide">Flappy Bird</span>
      </div>
      <div className="flex items-center gap-4 text-sm text-gray-400">
        <span>Space / Click to Flap</span>
      </div>
    </nav>
  );
}
