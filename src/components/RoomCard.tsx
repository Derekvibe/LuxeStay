import { Room } from '@/data/rooms';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';

interface RoomCardProps {
  room: Room;
  onReserve: (room: Room) => void;
}

export const RoomCard = ({ room, onReserve }: RoomCardProps) => {
  return (
    <Card className="overflow-hidden group hover:shadow-luxury transition-all duration-300">
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={room.image.startsWith('/images') ? room.image : `/images/${room.image}`}
          alt={room.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        {!room.available && (
          <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
            <Badge variant="destructive">Not Available</Badge>
          </div>
        )}
      </div>

      <CardHeader>
        <div className="flex items-start justify-between">
          <CardTitle className="text-xl">{room.name}</CardTitle>
          <div className="text-right">
            <div className="text-2xl font-bold text-accent">${room.price}</div>
            <div className="text-xs text-muted-foreground">per night</div>
          </div>
        </div>
        <CardDescription className="mt-2">{room.description}</CardDescription>
      </CardHeader>

      <CardContent>
        <div className="space-y-2">
          {room.features.map((feature, index) => (
            <div key={index} className="flex items-center gap-2 text-sm">
              <Check className="h-4 w-4 text-accent" />
              <span>{feature}</span>
            </div>
          ))}
        </div>
      </CardContent>

      <CardFooter>
        <Button
          onClick={() => onReserve(room)}
          disabled={!room.available}
          className="w-full"
          variant="default"
        >
          {room.available ? 'Reserve Now' : 'Unavailable'}
        </Button>
      </CardFooter>
    </Card>
  );
};
