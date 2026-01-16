import { Button } from "@/components/ui/button";

const CTA = () => {
  return (
    <section className="py-20 px-6 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6">
          Streamline Your Team’s Content Workflow with Planora
        </h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Plan, collaborate, and publish smarter — all from one place. 
          Centralize content calendars, approvals, and scheduling to keep every project on track.
        </p>
        <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
          Start Planning Today
        </Button>
      </div>
    </section>
  );
};

export default CTA;
