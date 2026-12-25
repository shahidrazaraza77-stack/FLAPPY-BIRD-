export default function Pipe({ x, gapY, pipeWidth = 80, gapSize = 180 }) {
  const topHeight = gapY - gapSize / 2;
  const bottomTop = gapY + gapSize / 2;
  
  return (
    <>
      {/* Top Pipe */}
      <div 
        className="absolute bg-green-500 border-4 border-green-700 rounded-b-lg shadow-lg"
        style={{
          left: x,
          top: 0,
          width: pipeWidth,
          height: topHeight,
        }}
      >
        <div className="absolute bottom-0 w-full h-8 bg-green-400 border-t-2 border-b-2 border-green-600 rounded-sm shadow-inner" style={{ left: '-4px', width: `calc(100% + 8px)` }}></div>
      </div>
      
      {/* Bottom Pipe */}
      <div 
        className="absolute bg-green-500 border-4 border-green-700 rounded-t-lg shadow-lg"
        style={{
          left: x,
          top: bottomTop,
          width: pipeWidth,
          bottom: 0,
        }}
      >
        <div className="absolute top-0 w-full h-8 bg-green-400 border-t-2 border-b-2 border-green-600 rounded-sm shadow-inner" style={{ left: '-4px', width: `calc(100% + 8px)` }}></div>
      </div>
    </>
  );
}