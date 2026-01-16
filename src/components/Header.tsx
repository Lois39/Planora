import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const Header = () => {
  return (
    <header className="py-6 px-6 sticky top-0 z-50 bg-background/80 backdrop-blur-sm">
      <motion.nav 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-7xl mx-auto bg-header rounded-full shadow-2xl py-3 px-8 flex items-center justify-between border border-border/10"
      >
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-primary via-primary to-orange-600 rounded-full flex items-center justify-center ring-2 ring-primary/20">
            {/* <span className="text-white font-bold text-sm">P</span> */}
          </div>
          <span className="font-bold text-lg text-header-foreground">PLANORA</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <a href="#home" className="text-header-foreground/80 hover:text-header-foreground transition-colors text-sm font-medium">Home</a>
          <a href="#pricing" className="text-header-foreground/80 hover:text-header-foreground transition-colors text-sm font-medium">Pricing</a>
          <a href="#features" className="text-header-foreground/80 hover:text-header-foreground transition-colors text-sm font-medium">Feature</a>
          <a href="#blog" className="text-header-foreground/80 hover:text-header-foreground transition-colors text-sm font-medium">Blog</a>
          <a href="#about" className="text-header-foreground/80 hover:text-header-foreground transition-colors text-sm font-medium">About Us</a>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" className="text-header-foreground hover:text-header-foreground hover:bg-transparent text-sm font-medium">
            Login
          </Button>
          <Button className="bg-primary text-white hover:bg-primary/90 rounded-full px-6 text-sm font-semibold shadow-lg shadow-primary/25">
            Register
          </Button>
        </div>
      </motion.nav>
    </header>
  );
};

export default Header;
