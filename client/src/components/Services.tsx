import { 
  Fuel, 
  Settings, 
  Car, 
  Battery, 
  Thermometer, 
  ClipboardCheck 
} from "lucide-react";

const services = [
  {
    icon: Fuel,
    title: "Oil Changes & Maintenance",
    description: "Regular oil changes, filter replacements, and preventive maintenance to keep your engine running smoothly.",
    features: ["Conventional & Synthetic Oil", "Filter Replacements", "Fluid Top-offs"],
    color: "primary"
  },
  {
    icon: Settings,
    title: "Engine Repair",
    description: "Complete engine diagnostics and repair services using advanced diagnostic equipment.",
    features: ["Engine Diagnostics", "Timing Belt Replacement", "Performance Optimization"],
    color: "accent"
  },
  {
    icon: Car,
    title: "Brake Service",
    description: "Comprehensive brake system inspection, repair, and replacement for your safety.",
    features: ["Brake Pad Replacement", "Rotor Resurfacing", "Brake Fluid Service"],
    color: "primary"
  },
  {
    icon: Battery,
    title: "Electrical Systems",
    description: "Expert electrical system diagnostics and repair for modern vehicle electronics.",
    features: ["Battery Testing & Replacement", "Alternator Service", "Wiring Diagnostics"],
    color: "accent"
  },
  {
    icon: Thermometer,
    title: "A/C & Heating",
    description: "Climate control system repair and maintenance for year-round comfort.",
    features: ["A/C Recharge & Repair", "Heater Core Service", "System Diagnostics"],
    color: "primary"
  },
  {
    icon: ClipboardCheck,
    title: "State Inspections",
    description: "Official state vehicle inspections and emissions testing by certified inspectors.",
    features: ["Safety Inspections", "Emissions Testing", "Registration Renewal"],
    color: "accent"
  }
];

export default function Services() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Our Services</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive automotive care from routine maintenance to complex repairs. 
              We service all makes and models with precision and care.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div 
                  key={index} 
                  className="service-card bg-card rounded-xl p-6 shadow-md hover:shadow-xl"
                  data-testid={`service-card-${index}`}
                >
                  <div className={`bg-${service.color} text-${service.color}-foreground w-16 h-16 rounded-lg flex items-center justify-center mb-4`}>
                    <IconComponent className="text-2xl" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex}>• {feature}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <button 
              onClick={scrollToContact}
              className="bg-primary text-primary-foreground px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary/90 transition-colors"
              data-testid="button-schedule-service"
            >
              Schedule Service Today
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
