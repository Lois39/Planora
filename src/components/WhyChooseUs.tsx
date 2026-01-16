import { Check, MessageSquare, Users, FileUp, Calendar } from 'lucide-react';

const FeatureCard = ({ children, title, description }) => (
  <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm text-center transform hover:scale-105 transition-transform duration-300">
    <div className="p-6 border-b border-gray-200/80 h-64 flex items-center justify-center bg-gray-50/50 rounded-t-2xl">
      <div className="w-full max-w-xs mx-auto">
        {children}
      </div>
    </div>
    <div className="p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-500 text-base leading-relaxed">{description}</p>
    </div>
  </div>
);


const WhyChooseUs = () => {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Why You Should Choose Planora
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Planora offers unparalleled features, reliability, and results, making it the top choice for effective content marketing solutions.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-4xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            
            {/* Card 1: Unified Content Calendar */}
            <FeatureCard
              title="Unified Content Calendar"
              description="Effortless content planning with a streamlined, drag-and-drop calendar for efficient organization."
            >
              <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200/80 w-full">
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Blog</span>
                  <span>Social</span>
                  <span>Ads</span>
                  <span>Email</span>
                </div>
                <div className="relative mt-2 h-2">
                  <div className="absolute w-full top-1/2 h-px bg-gray-200"></div>
                  <div className="absolute left-0 top-1/2 w-full flex justify-between">
                    <div className="w-1.5 h-1.5 bg-gray-200 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-gray-200 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-gray-200 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-gray-200 rounded-full"></div>
                  </div>
                </div>
                <div className="mt-4">
                  <button className="w-24 mx-auto text-xs py-1.5 bg-orange-500 text-white rounded-full">
                    Schedule
                  </button>
                </div>
                <div className="mt-4 flex items-center justify-between bg-white border border-gray-200 rounded-md px-3 py-2 text-sm">
                  <span className="text-gray-600">Plan 4 New Posts</span>
                  <Calendar className="w-4 h-4 text-orange-400" />
                </div>
                <div className="mt-2 space-y-1.5 text-left">
                  <div className="w-full h-3 bg-gray-100 rounded-sm"></div>
                  <div className="w-5/6 h-3 bg-gray-100 rounded-sm"></div>
                  <div className="w-full h-3 bg-gray-100 rounded-sm"></div>
                </div>
              </div>
            </FeatureCard>

            {/* Card 2: Seamless Collaboration */}
             <FeatureCard
              title="Seamless Team Collaboration"
              description="A supportive, unified workspace for every project, keeping your team perfectly in sync."
            >
              <div className="space-y-4 w-full">
                <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200/80 w-full text-center">
                   <p className="text-xs font-semibold text-orange-500">PLANORA AI</p>
                   <p className="text-sm mt-2 text-gray-700 font-medium">Unveiling the Secrets to Pinpointing Your Ideal Content Angle for...</p>
                   <div className="mt-3 inline-block bg-orange-500 p-1.5 rounded-full">
                     <MessageSquare className="w-4 h-4 text-white"/>
                   </div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200/80 w-full">
                  <div className="flex justify-center items-center space-x-2">
                    <div className="w-8 h-8 rounded-full bg-red-200"></div>
                    <div className="w-8 h-8 rounded-full bg-green-200"></div>
                    <div className="w-8 h-8 rounded-full bg-blue-200"></div>
                    <div className="w-8 h-8 rounded-full bg-yellow-200"></div>
                    <div className="w-8 h-8 rounded-full bg-purple-200"></div>
                  </div>
                   <p className="text-sm mt-3 font-bold text-gray-800">Team Workspace</p>
                   <p className="text-xs text-gray-500 mt-1">Global collaboration for seamless content creation across diverse teams.</p>
                </div>
              </div>
            </FeatureCard>

            {/* Card 3: One-Click Publishing */}
            <FeatureCard
              title="One-Click Publishing"
              description="Protecting your workflow every step of the way with streamlined, secure publishing."
            >
                <div className="bg-white p-3 rounded-lg shadow-md border border-gray-200/80 w-full">
                    <div className="flex justify-between items-center">
                        <p className="text-sm font-medium text-gray-700">Publish Content</p>
                        <div className="w-3 h-3 rounded-sm border border-gray-400 flex items-center justify-center text-gray-400 text-xs">x</div>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-md mt-3 py-3 px-4 flex justify-between items-center">
                        <p className="text-gray-700 tracking-widest text-sm">•••• •••• One-Click</p>
                        <FileUp className="w-4 h-4 text-orange-500" />
                    </div>
                    <div className="bg-gray-50/80 p-3 mt-3 rounded-md border border-gray-200/60">
                         <div className="flex justify-center items-center space-x-4">
                            <div className="w-2.5 h-2.5 border border-gray-300 rounded-full"></div>
                            <div className="w-2.5 h-2.5 border border-gray-300 rounded-full"></div>
                            <div className="w-2.5 h-2.5 bg-orange-500 rounded-full"></div>
                            <div className="w-2.5 h-2.5 border border-gray-300 rounded-full"></div>
                         </div>
                         <button className="mt-4 w-full text-sm py-2 bg-orange-500 text-white rounded-md">
                            Publish
                        </button>
                    </div>
                </div>
            </FeatureCard>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyChooseUs;
