export default function Bird({ y, rotation }) {
  return (
    <div
      className="absolute w-[34px] h-[24px] rounded-full bg-yellow-400 border-2 border-yellow-600 shadow-md flex items-center justify-center z-10"
      style={{
        left: 83,
        top: `${y - 12}px`,
        transform: `rotate(${rotation}deg)`,
        transition: 'transform 0.1s ease-out'
      }}
    >
      <div className="absolute right-1 top-1 w-2 h-2 bg-white rounded-full flex items-center justify-center">
        <div className="w-1 h-1 bg-black rounded-full ml-1"></div>
      </div>
      <div className="absolute -right-2 top-3 w-4 h-2 bg-orange-500 rounded-full"></div>
    </div>
  );
}