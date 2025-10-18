import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Star, Wifi, Dumbbell, UtensilsCrossed, Waves } from 'lucide-react';
import { rooms } from '@/data/rooms';

// ✅ Correct way: import all assets directly from /src/assets
import heroLobby from '@/assets/hero-lobby.jpg';
import poolImg from '@/assets/pool.jpg';
import gymImg from '@/assets/gym.jpg';
import spaImg from '@/assets/spa.jpg';
import restaurantImg from '@/assets/restaurant.jpg';

const Home = () => {
  const featuredRooms = rooms.slice(0, 3);

  const amenities = [
    { name: 'Infinity Pool', image: poolImg, icon: Waves },
    { name: 'Fitness Center', image: gymImg, icon: Dumbbell },
    { name: 'Luxury Spa', image: spaImg, icon: Star },
    { name: 'Fine Dining', image: restaurantImg, icon: UtensilsCrossed },
  ];

  const testimonials = [
    {
      name: 'Sarah Mitchell',
      comment: 'Absolutely stunning! The service exceeded all expectations. Every detail was perfect.',
      rating: 5,
    },
    {
      name: 'James Chen',
      comment: 'The most luxurious hotel experience. The rooms are beautiful and the staff is exceptional.',
      rating: 5,
    },
    {
      name: 'Emily Rodriguez',
      comment: 'A truly unforgettable stay. The attention to detail and comfort is unmatched.',
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroLobby}
            alt="Luxury Hotel Lobby"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20" />
        </div>

        <div className="relative z-10 text-center text-white px-4 space-y-6 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Your Perfect Stay Awaits
            <span className="block text-accent mt-2">at LuxeStay</span>
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-white/90">
            Experience unparalleled luxury and comfort in the heart of the city
          </p>
          <Link to="/rooms">
            <Button size="lg" className="text-lg px-8">
              Book Now
            </Button>
          </Link>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-slide-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Rooms</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover our handpicked selection of luxury accommodations
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredRooms.map((room, index) => (
              <Card
                key={room.id}
                className="group overflow-hidden hover:shadow-luxury transition-all duration-300"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  {/* ✅ FIX: use imported image path instead of /src */}
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-semibold">{room.name}</h3>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-accent">${room.price}</div>
                      <div className="text-xs text-muted-foreground">per night</div>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-4">{room.description}</p>
                  <Link to="/rooms">
                    <Button variant="outline" className="w-full">
                      View Details
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/rooms">
              <Button size="lg" variant="default">
                View All Rooms
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Amenities Gallery */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">World-Class Amenities</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Indulge in our exceptional facilities designed for your comfort and pleasure
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {amenities.map((amenity, index) => {
              const Icon = amenity.icon;
              return (
                <Card
                  key={index}
                  className="group overflow-hidden hover:shadow-luxury transition-all duration-300"
                >
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={amenity.image}
                      alt={amenity.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                      <div className="flex items-center gap-3 text-white">
                        <Icon className="h-6 w-6 text-accent" />
                        <h3 className="text-lg font-semibold">{amenity.name}</h3>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Guest Reviews</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Hear what our valued guests have to say about their experience
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-card transition-shadow">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic">
                    "{testimonial.comment}"
                  </p>
                  <p className="font-semibold">{testimonial.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
