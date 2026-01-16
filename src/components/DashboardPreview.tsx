import { motion } from "framer-motion";
import { Calendar, Users, BarChart3, FileText, HelpCircle, ChevronDown, ChevronUp, Lightbulb, PlusCircle, Clock, CheckCircle } from "lucide-react";
import { useState } from "react";

const DashboardPreview = () => {
  const [expandedItem, setExpandedItem] = useState<string | null>("blog-strategy");

  const menuItems = [
    { icon: Calendar, label: "Smart Calendar", active: true },
    { icon: FileText, label: "Content Planner", active: false },
    { icon: Users, label: "Collaboration", active: false },
    { icon: BarChart3, label: "Analytics", active: false },
    { icon: Lightbulb, label: "Idea Hub", active: false },
    { icon: HelpCircle, label: "Support", active: false },
  ];

  const projects = [
    { name: "Q4 Blog Strategy", value: "8/12 Tasks", percent: 66 },
    { name: "New Feature Launch", value: "21/30 Tasks", percent: 70 },
    { name: "Weekly Newsletter", value: "3/4 Tasks", percent: 75 },
  ];

  const recentActivity = [
    { user: "Alex", action: "published a new blog post:", item: "The Future of AI in Content Creation", time: "2h ago" },
    { user: "Maria", action: "completed a task in:", item: "Q4 Blog Strategy", time: "5h ago" },
    { user: "Sam", action: "added a new idea to the hub:", item: "Video Series on SEO", time: "1d ago" },
  ];

  return (
    <section className="pt-8 pb-12 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-white/60 to-white/40 backdrop-blur-xl rounded-3xl p-4 md:p-8 border border-white/20 relative overflow-hidden shadow-[0_-8px_20px_-6px_rgba(0,0,0,0.15)]"
        >
          {/* Fade effect at bottom - increased height for a smoother fade */}
          <div className="absolute bottom-0 left-0 right-0 h-52 bg-gradient-to-t from-background to-transparent z-20 pointer-events-none"></div>
          
          {/* Glassmorphic overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent"></div>
          
          <div className="grid md:grid-cols-[300px_1fr] gap-6 relative z-10">
            {/* Sidebar */}
            <motion.div
              initial={{ x: -30, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-white/40"
            >
              <div className="flex items-center gap-3 mb-6 pb-6 border-b border-border/10">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-bg-primary-600 rounded-full flex items-center justify-center ring-2 ring-primary/20">
                  {/* <span className="text-white font-bold text-lg">P</span> */}
                </div>
                <span className="font-bold text-xl tracking-wider">PLANORA</span>
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between mb-3 text-sm text-muted-foreground">
                  <span>Main Menu</span>
                  <ChevronDown className="w-4 h-4" />
                </div>

                <div className="space-y-1">
                  {menuItems.map((item, index) => (
                    <motion.div
                      key={item.label}
                      initial={{ x: -20, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all cursor-pointer ${
                        item.active
                          ? "bg-primary/10 text-primary border border-primary/20"
                          : "hover:bg-muted/50 text-muted-foreground"
                      }`}
                    >
                      <item.icon className="w-5 h-5" />
                      <span className="text-sm font-medium">{item.label}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Main Content */}
            <div className="space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { label: "Content Published", value: "128", Icon: CheckCircle, update: "This Month" },
                  { label: "Upcoming Deadlines", value: "12", Icon: Clock, update: "Next 7 Days" },
                  { label: "New Ideas", value: "34", Icon: Lightbulb, update: "In the Hub" },
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                    className="bg-white/70 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-white/40"
                  >
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">{stat.label}</p>
                        <h3 className="text-3xl font-bold">{stat.value}</h3>
                        <p className="text-xs text-muted-foreground">{stat.update}</p>
                      </div>
                      <stat.Icon className="w-6 h-6 text-primary" />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Project Deadlines Section */}
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="bg-white/70 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-white/40"
              >
                 <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold mb-1">Project Deadlines</h3>
                    <p className="text-sm text-muted-foreground">Manage and track your content launch deadlines.</p>
                  </div>
                  <a href="#" className="text-primary text-sm font-medium hover:underline">
                    View All →
                  </a>
                </div>

                <div className="space-y-4 mt-6">
                  {projects.map((project, index) => (
                    <motion.div
                      key={project.name}
                      initial={{ x: 30, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                      className="space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-sm">{project.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-muted-foreground">{project.value}</span>
                          <span className="text-sm font-bold">{project.percent}%</span>
                          <button
                            onClick={() => setExpandedItem(expandedItem === project.name ? null : project.name)}
                            className="text-muted-foreground hover:text-foreground transition-colors"
                          >
                            {expandedItem === project.name ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                      <div className="h-2.5 bg-muted/30 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${project.percent}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.8 + index * 0.1 }}
                          className="h-full bg-gradient-to-r from-primary to-bg-primary-500 rounded-full"
                        ></motion.div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Recent Activity and Quick Access */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Activity */}
                <motion.div
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="bg-white/70 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-white/40"
                >
                  <h3 className="text-xl font-bold mb-4">Recent Activity</h3>
                  <div className="space-y-4">
                    {recentActivity.map((activity, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-muted/40 flex-shrink-0"></div>
                        <div>
                          <p className="text-sm">
                            <span className="font-semibold">{activity.user}</span> {activity.action} <span className="text-primary font-medium">"{activity.item}"</span>
                          </p>
                          <p className="text-xs text-muted-foreground">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* Quick Access */}
                <motion.div
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  className="bg-white/70 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-white/40"
                >
                  <h3 className="text-xl font-bold mb-4">Quick Access</h3>
                  <div className="space-y-3">
                    <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors">
                      <PlusCircle className="w-5 h-5" />
                      <span className="text-sm font-medium">Create New Post</span>
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-muted/50 text-muted-foreground transition-colors">
                      <Lightbulb className="w-5 h-5" />
                      <span className="text-sm font-medium">Submit an Idea</span>
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-muted/50 text-muted-foreground transition-colors">
                      <Calendar className="w-5 h-5" />
                      <span className="text-sm font-medium">View Full Calendar</span>
                    </button>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DashboardPreview;