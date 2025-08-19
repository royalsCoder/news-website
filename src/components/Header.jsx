


import React from 'react'

const Header = ({filter,setFilter}) => {
  return (
    <>
           <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="animate-fade-in">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                NewsHub
              </h1>
              
            </div>

            <div className="flex space-x-2 animate-slide-up">
              {["all", "latest", "old"].map((filterType) => (
                <button
                  key={filterType}
                  onClick={() => setFilter(filterType)}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                    filter === filterType
                      ? "bg-blue-600 text-white shadow-lg"
                      : "bg-white text-gray-600 hover:bg-blue-50 hover:text-blue-600"
                  }`}
                >
                  {filterType === "all"
                    ? "All News"
                    : filterType === "latest"
                    ? "Latest"
                    : "Archive"}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>
    </>
  )
}

export default Header
