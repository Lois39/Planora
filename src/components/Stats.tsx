import { motion } from "framer-motion";

const Stats = () => {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-7xl mx-auto bg-white rounded-2xl border border-gray-200/80 py-12 px-6 md:py-16 md:px-12"
      >
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-10 md:gap-8">
          {/* Left Column: Title and Description */}
          <div className="md:max-w-md lg:max-w-lg">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Empowering Teams to Plan Smarter
            </h2>
            <p className="mt-2 text-base md:text-lg text-muted-foreground">
              Planora helps content teams collaborate seamlessly — from idea to publish — with transparency at every step.
            </p>
          </div>

          {/* Right Column: Stats */}
          <div className="flex items-center justify-center gap-8 sm:gap-10 md:gap-12 lg:gap-16 flex-shrink-0">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <div className="text-4xl lg:text-5xl font-bold mb-1">12k+</div>
              <div className="text-sm md:text-base text-muted-foreground">Content Campaigns</div>
            </motion.div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              <div className="text-4xl lg:text-5xl font-bold mb-1">3.5k+</div>
              <div className="text-sm md:text-base text-muted-foreground">Active Teams</div>
            </motion.div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
            >
              <div className="text-4xl lg:text-5xl font-bold mb-1">98%</div>
              <div className="text-sm md:text-base text-muted-foreground">Faster Approvals</div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Stats;
