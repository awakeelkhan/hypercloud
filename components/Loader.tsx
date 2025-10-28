
import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="flex items-center justify-center h-full w-full bg-gray-900">
      <div className="relative flex flex-col items-center">
        <div className="w-24 h-24 border-4 border-dashed rounded-full animate-spin border-indigo-500"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white text-sm font-semibold">
          Generating
        </div>
         <p className="text-indigo-300 mt-4">Crafting visuals with AI...</p>
      </div>
    </div>
  );
};

export default Loader;
