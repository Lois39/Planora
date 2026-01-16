import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Calendar, Sparkles } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative py-20 px-6 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Badge 
              variant="outline" 
              className="mb-6 px-6 py-2.5 text-sm border-primary/30 bg-background/50 backdrop-blur-sm text-primary font-medium rounded-full"
            >
              <Calendar className="w-4 h-4 mr-2 inline" />
              50k+ Campaigns Managed
            </Badge>
          </motion.div>
          
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
          >
            Plan, Write, and Publish<br />
            All Your Content in One Smart Calendar
          </motion.h1>
          
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-lg md:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto font-normal"
          >
            Collaborate with your team, manage ideas, and hit every launch deadline with confidence.
          </motion.p>
          
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex gap-4 justify-center flex-wrap"
          >
            <Button size="lg" className="bg-primary text-white hover:bg-primary/90 rounded-full px-8 text-base font-semibold shadow-xl shadow-primary/25">
              Get Started
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 text-base font-semibold border-2 border-primary/20 text-foreground hover:bg-primary/5">
              Learn More
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
