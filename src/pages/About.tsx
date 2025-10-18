import { Card, CardContent } from '@/components/ui/card';
import { Shield, Award, Clock, HeartHandshake } from 'lucide-react';
import heroLobby from '@/assets/hero-lobby.jpg';

const About = () => {
  const features = [
    {
      icon: Shield,
      title: 'Comfort',
      description: 'Premium bedding and amenities ensuring the most restful stay possible.',
    },
    {
      icon: Award,
      title: 'Cleanliness',
      description: 'Impeccable standards maintained throughout our property with rigorous protocols.',
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Round-the-clock concierge service ready to assist with any request.',
    },
    {
      icon: HeartHandshake,
      title: 'Affordability',
      description: 'Luxury experiences at competitive rates without compromising quality.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroLobby}
            alt="LuxeStay Hotel"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-hero" />
        </div>
        
        <div className="relative z-10 text-center text-white px-4 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About LuxeStay</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-white/90">
            Where luxury meets exceptional service
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 animate-slide-up">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Founded in 2010, LuxeStay has redefined the luxury hospitality experience
                  in the heart of the city. Our vision was simple yet ambitious: to create
                  a haven where elegance meets comfort, and every guest feels like royalty.
                </p>
                <p>
                  Over the years, we've grown from a boutique hotel to a premier destination,
                  earning numerous accolades and the trust of discerning travelers from around
                  the world. Our commitment to excellence drives everything we do, from the
                  finest linens to the most attentive service.
                </p>
                <p>
                  At LuxeStay, we believe that luxury is not just about opulence—it's about
                  creating unforgettable experiences, fostering genuine connections, and
                  providing a sanctuary where our guests can truly unwind and rejuvenate.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose <span className="text-accent">LuxeStay?</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover what sets us apart and makes every stay exceptional
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={index}
                  className="text-center hover:shadow-luxury transition-all duration-300 group"
                >
                  <CardContent className="p-6">
                    <div className="mb-4 inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 group-hover:bg-accent/20 transition-colors">
                      <Icon className="h-8 w-8 text-accent" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold mb-4 text-accent">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To provide an unparalleled hospitality experience that exceeds expectations
                  through exceptional service, luxurious accommodations, and attention to
                  every detail. We strive to create lasting memories for each guest.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4 text-accent">Our Values</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Excellence in every interaction and service</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Integrity and transparency in all operations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Sustainability and environmental responsibility</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Innovation in hospitality services</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
