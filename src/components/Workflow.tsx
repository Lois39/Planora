import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const Workflow = () => {

  const [activeTab, setActiveTab] = useState("Planner");

  const tabItems = ["Planner", "Collaboration", "Publishing", "Analytics"];

  const accordionItems = [
    {
      title: "Unified Content Calendar",
      content: "Plan and visualize all your content across different channels in one intuitive, drag-and-drop calendar.",
    },
    {
      title: "Seamless Team Collaboration",
      content: "Invite teammates, assign tasks, leave feedback, and approve content without ever leaving the platform.",
    },
    {
      title: "One-Click Publishing",
      content: "Connect your blog and social media accounts to publish your content directly from Planora, saving you time.",
    },
];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto space-y-24">
        {/* Section 1: Define Your Target Audience */}
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Define Your Target Audience with Precision
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Create detailed audience personas to ensure every piece of content is perfectly tailored to the right people, boosting relevance and engagement.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Understand your audience's needs and interests to build a content strategy that truly resonates and builds a loyal following.
            </p>
            <button className="px-6 py-2 border border-gray-300 rounded-full font-medium hover:bg-gray-100 transition-colors">
              Start Planning
            </button>
          </motion.div>
          
          <motion.div
            initial={{ x: 30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-xl border border-gray-200/90 shadow-sm p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h4 className="font-bold text-gray-800">Create Audience Persona</h4>
                <p className="text-sm text-gray-500">Content Strategy</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-600 mb-2 block">Persona Name</label>
                <input type="text" placeholder="e.g., Tech Enthusiasts" className="w-full px-4 py-2 rounded-md border border-gray-300 bg-white/50 text-sm" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600 mb-2 block">Channels</label>
                <div className="flex gap-2">
                  <button className="flex-1 px-3 py-1.5 rounded-md border border-gray-300 bg-white text-sm">Blog</button>
                  <button className="flex-1 px-3 py-1.5 rounded-md border border-gray-300 bg-white text-sm">Social</button>
                  <button className="flex-1 px-3 py-1.5 rounded-md border border-gray-300 bg-white text-sm">Newsletter</button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="rounded-lg p-3" style={{ background: 'linear-gradient(to top right, #FFF7F2, #FFFFFF)' }}>
                  <div className="flex items-center gap-1 mb-1">
                    {[...Array(5)].map((_, i) => <div key={i} className="w-1 h-1 rounded-full bg-orange-500"></div>)}
                  </div>
                  <div className="text-xl font-bold text-gray-800">128</div>
                  <div className="text-xs text-gray-500">Content Published</div>
                </div>
                <div className="rounded-lg p-3" style={{ background: 'linear-gradient(to top right, #FFF7F2, #FFFFFF)' }}>
                   <div className="flex items-center gap-1 mb-1">
                    {[...Array(5)].map((_, i) => <div key={i} className="w-1 h-1 rounded-full bg-orange-500"></div>)}
                  </div>
                  <div className="text-xl font-bold text-gray-800">1.2M</div>
                  <div className="text-xs text-gray-500">Audience Reach</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Section 2: Track Performance */}
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-xl border border-gray-200/90 shadow-sm p-6 md:order-first"
          >
            <h3 className="text-lg font-bold text-gray-800 mb-4">CONTENT DASHBOARD</h3>
            <div className="grid grid-cols-2 gap-y-4 gap-x-2">
              {['8.2M', '12.4k', '78%', '2.1M'].map((value, index) => (
                <div key={index}>
                  <p className="text-sm text-gray-500">{['VIEWS', 'SHARES', 'ENGAGEMENT', 'TOTAL REACH'][index]}</p>
                  <p className="text-2xl font-bold text-gray-900">{value}</p>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ x: 30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:order-last"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Track Performance and Boost Engagement
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Use our built-in analytics to understand what content performs best. Track key metrics, discover trends, and make data-driven decisions to optimize your strategy.
            </p>
            <div className="space-y-3 mb-8">
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-orange-500" />
                <span className="text-gray-700">Track key performance indicators in real-time.</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-orange-500" />
                <span className="text-gray-700">Understand what content resonates with your audience.</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-orange-500" />
                <span className="text-gray-700">Optimize your strategy with actionable insights.</span>
              </div>
            </div>
            <button className="px-6 py-2 border border-gray-300 rounded-full font-medium hover:bg-gray-100 transition-colors">
              View Analytics
            </button>
          </motion.div>
        </div>

        {/* Section 3: Streamline Workflow */}
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Streamline Your Entire Content Workflow
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              From idea to publication, Planora is your central hub. Manage your content pipeline, collaborate with your team, and automate publishing to save time.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Generate brilliant ideas, manage them in a centralized hub, and hit every deadline with a clear, organized, and efficient workflow.
            </p>
          </motion.div>

          <motion.div
            initial={{ x: 30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="border-b border-gray-200">
              <nav className="-mb-px flex space-x-6">
                {tabItems.map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors
                      ${activeTab === tab 
                        ? 'border-orange-500 text-orange-600' 
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`
                    }
                  >
                    {tab}
                  </button>
                ))}
              </nav>
            </div>

            <div className="mt-6 space-y-4">
              {accordionItems.map((item, index) => (
                <div key={index} className="p-4 border border-gray-200/90 rounded-lg flex items-start gap-4">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-orange-500 mt-1"></div>
                  <div>
                    <h4 className="font-bold text-gray-800">{item.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{item.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Workflow;