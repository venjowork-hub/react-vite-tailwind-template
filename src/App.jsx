function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden">
        <div className="p-8">
          <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold">
            Welcome to React + Vite
          </div>
          <h1 className="block mt-1 text-lg leading-tight font-medium text-black">
            Your project is ready! 🚀
          </h1>
          <p className="mt-2 text-gray-500">
            Start building amazing things with React, Vite and Tailwind CSS.
          </p>
          <div className="mt-6">
            <button className="bg-indigo-500 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded transition duration-200">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
