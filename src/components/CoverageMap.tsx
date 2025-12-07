import React from 'react';
import { MapPin, Wifi, Signal, Clock } from 'lucide-react';

function CoverageMap() {
  return (
    <div className="relative w-full h-full">
      {/* Helium Map */}
      <div className="w-full h-full rounded-lg overflow-hidden">
        <iframe
          src="https://explorer.helium.com/coverage"
          className="w-full h-full border-0"
          title="Helium Network Coverage Map"
        />
      </div>

      {/* Coming Soon Overlay */}
      <div className="absolute inset-0 bg-black/80 flex items-center justify-center backdrop-blur-sm">
        <div className="text-center bg-[#1a1a1a]/90 p-8 rounded-lg max-w-lg mx-4">
          <Signal className="h-12 w-12 text-blue-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Interactive Map Coming Soon!</h2>
          <p className="text-gray-400 mb-4">
            Our enhanced coverage map with real-time data and interactive features is under development. 
            Stay tuned for an improved experience.
          </p>
          <div className="flex items-center justify-center">
            <Clock className="h-5 w-5 text-yellow-500 mr-2" />
            <span className="text-yellow-500 font-medium">Expected Launch: Q3 2025</span>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-[#1a1a1a]/90 p-4 rounded-lg shadow-lg">
        <h4 className="font-semibold mb-2">Coverage Density</h4>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-full bg-blue-500/100" />
            <span className="text-sm">High Coverage</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-full bg-blue-500/60" />
            <span className="text-sm">Medium Coverage</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-full bg-blue-500/20" />
            <span className="text-sm">Low Coverage</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CoverageMap;