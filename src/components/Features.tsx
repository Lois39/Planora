import { motion } from "framer-motion";
import { CalendarDays, CheckCircle2, Share2 } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: CalendarDays,
      title: "Centralized Planning",
      description: "Organize campaigns, posts, and deadlines in one shared team calendar for a clear overview of everything in motion."
    },
    {
      icon: CheckCircle2,
      title: "Approval Workflows",
      description: "Simplify reviews and sign-offs with built-in approval steps so every piece of content goes out polished and on time."
    },
    {
      icon: Share2,
      title: "Seamless Publishing",
      description: "Publish across all your connected channels directly from Planora — no more switching between tabs or tools."
    }
  ];

  return (
    <section className="py-20 px-6 bg-white" id="features">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Simplify How Your Team Plans and Publishes
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Planora centralizes your content calendar, approval workflows, and publishing process — built for modern marketing teams.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="bg-white border border-border rounded-2xl p-8 hover:shadow-xl transition-shadow relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative z-10">
                <div className="w-14 h-14 bg-gradient-to-br from-primary/20 to-primary/5 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
