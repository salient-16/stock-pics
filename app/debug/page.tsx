"use client";

export default function DebugPage() {
  console.log("🔄 Debug page rendering");
  
  return (
    <div className="min-h-screen bg-black p-8">
      <h1 className="text-4xl font-bold text-white mb-8">DEBUG PAGE</h1>
      
      {/* TEST 1: Plain HTML button */}
      <div className="mb-8 p-6 bg-red-900/50 rounded-2xl">
        <h2 className="text-2xl font-bold text-white mb-4">TEST 1: Plain HTML</h2>
        <button 
          className="px-8 py-4 bg-red-600 text-white text-xl font-bold rounded-xl"
          onClick={() => console.log("RED BUTTON CLICKED")}
        >
          🔴 PLAIN HTML BUTTON
        </button>
      </div>
      
      {/* TEST 2: Import LikeButton */}
      <div className="mb-8 p-6 bg-blue-900/50 rounded-2xl">
        <h2 className="text-2xl font-bold text-white mb-4">TEST 2: Import LikeButton</h2>
        <div className="border-4 border-yellow-500 p-4 rounded-xl">
          <button className="px-8 py-4 bg-blue-600 text-white text-xl font-bold rounded-xl">
            🔵 PLACEHOLDER (Replace with LikeButton)
          </button>
        </div>
      </div>
      
      {/* TEST 3: Direct button in JSX */}
      <div className="mb-8 p-6 bg-green-900/50 rounded-2xl">
        <h2 className="text-2xl font-bold text-white mb-4">TEST 3: Direct JSX</h2>
        <div className="border-4 border-green-500 p-4 rounded-xl">
          <button className="px-8 py-4 bg-green-600 text-white text-xl font-bold rounded-xl">
            🟢 DIRECT JSX BUTTON
          </button>
        </div>
      </div>
      
      {/* DEBUG OVERLAY */}
      <div className="fixed top-4 left-4 p-4 bg-purple-700 text-white rounded-lg border-4 border-yellow-400">
        <div className="font-bold text-lg">🛠️ DEBUG OVERLAY</div>
        <div className="text-sm">Page loaded: {new Date().toLocaleTimeString()}</div>
      </div>
    </div>
  );
}