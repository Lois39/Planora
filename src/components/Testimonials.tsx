import { UserCircle2, Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sofia Mendes",
      role: "Content Strategist",
      icon: UserCircle2,
      text: "Planora keeps our campaigns organized from draft to publish. The approval flow alone cut our turnaround time by half.",
      rating: 5
    },
    {
      name: "Dylan Reyes",
      role: "Social Media Lead",
      icon: UserCircle2,
      text: "I love how our entire content calendar lives in one place. Everyone’s aligned, and last-minute changes are stress-free.",
      rating: 5
    },
    {
      name: "Priya Nair",
      role: "Creative Director",
      icon: UserCircle2,
      text: "The transparency Planora brings is a game changer. I can track feedback, see progress, and keep my team focused effortlessly.",
      rating: 5
    },
    {
      name: "Marcus Lee",
      role: "Brand Manager",
      icon: UserCircle2,
      text: "Planora made our publishing workflow smooth and reliable. It feels like the missing link between planning and execution.",
      rating: 5
    }
  ];

  return (
    <section className="py-20 px-6 bg-secondary">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Trusted by Collaborative Teams Worldwide
          </h2>
          <p className="text-lg text-muted-foreground">
            See how leading teams use Planora to plan, approve, and publish together seamlessly
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-2xl p-8 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <testimonial.icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-muted-foreground mb-4 leading-relaxed">{testimonial.text}</p>
              <div className="flex gap-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-primary fill-primary" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
