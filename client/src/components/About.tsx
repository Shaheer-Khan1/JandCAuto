import { Award, Bolt, Handshake } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">About J&L Auto Inc</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Founded in 1995, J&L Auto Inc has been serving the community with honest, reliable automotive services. 
              Our ASE-certified technicians are committed to keeping your vehicle running safely and efficiently.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1632823471565-1ecdf03e0ce8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Professional technician performing engine diagnostics" 
                className="rounded-xl shadow-lg w-full h-auto"
                data-testid="img-technician"
              />
            </div>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-primary text-primary-foreground p-3 rounded-lg">
                  <Award className="text-xl" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">ASE Certified Excellence</h3>
                  <p className="text-muted-foreground">Our technicians maintain the highest industry certifications and continuously update their skills.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-accent text-accent-foreground p-3 rounded-lg">
                  <Bolt className="text-xl" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">State-of-the-Art Equipment</h3>
                  <p className="text-muted-foreground">We invest in the latest diagnostic tools and equipment to service modern vehicles.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-primary text-primary-foreground p-3 rounded-lg">
                  <Handshake className="text-xl" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Honest & Transparent</h3>
                  <p className="text-muted-foreground">We provide detailed explanations and fair pricing for all our services.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
