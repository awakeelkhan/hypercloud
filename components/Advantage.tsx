import React from 'react';
import { MissionIcon, DifferenceIcon, ServicesIcon, CheckCircleIcon } from './icons';

const Advantage: React.FC = () => {
  return (
    <section className="py-24 bg-gray-950">
      <div className="container mx-auto px-6 animate-fadeInUp">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 to-green-300">
            Transforming Digital Infrastructure into Strategic Advantage
          </h2>
          <p className="text-lg text-indigo-400 mt-4 max-w-3xl mx-auto">
            From Automated Workflows to Predictive AI: HyperCloud Powers the Impossible.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-gray-900 border border-indigo-900/50 p-8 rounded-xl transform hover:-translate-y-2 transition-transform duration-300 group hover:border-green-500/50">
            <div className="flex items-center mb-4">
              <MissionIcon className="h-10 w-10 text-green-400 transition-colors duration-300 group-hover:text-green-300" />
              <h3 className="text-2xl font-bold text-white ml-4">Our Mission</h3>
            </div>
            <p className="text-gray-300">
              To solve the world's most challenging operational complexities through Hyper-converged technology solutions, delivering unparalleled efficiency, insight, and control.
            </p>
          </div>
          
          {/* Card 2 */}
          <div className="bg-gray-900 border border-indigo-900/50 p-8 rounded-xl transform hover:-translate-y-2 transition-transform duration-300 group hover:border-green-500/50">
            <div className="flex items-center mb-4">
              <DifferenceIcon className="h-10 w-10 text-green-400 transition-colors duration-300 group-hover:text-green-300" />
              <h3 className="text-2xl font-bold text-white ml-4">The HyperCloud Difference</h3>
            </div>
            <p className="text-gray-300">
              <strong className="text-indigo-300 block mb-1">Proven Scale & Sensitivity:</strong> We build systems for high-consequence environments.
            </p>
            <p className="text-gray-300 mt-2">
              <strong className="text-indigo-300 block mb-1">Deep-Dive Expertise:</strong> We engineer sector-specific solutions, not just features.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-gray-900 border border-indigo-900/50 p-8 rounded-xl md:col-span-2 lg:col-span-1 transform hover:-translate-y-2 transition-transform duration-300 group hover:border-green-500/50">
            <div className="flex items-center mb-4">
              <ServicesIcon className="h-10 w-10 text-green-400 transition-colors duration-300 group-hover:text-green-300" />
              <h3 className="text-2xl font-bold text-white ml-4">Core Services</h3>
            </div>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start"><CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 mt-1 flex-shrink-0" /> AI-Powered IoT Management</li>
              <li className="flex items-start"><CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 mt-1 flex-shrink-0" /> Automated Workflow Solutions</li>
              <li className="flex items-start"><CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 mt-1 flex-shrink-0" /> Real-Time Asset & Location Tracking</li>
              <li className="flex items-start"><CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 mt-1 flex-shrink-0" /> Enterprise Cloud & Software Integration</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Advantage;