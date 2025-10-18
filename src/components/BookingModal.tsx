import { Room } from '@/data/rooms';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Calendar, Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface BookingModalProps {
  room: Room | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const BookingModal = ({ room, open, onOpenChange }: BookingModalProps) => {
  const { toast } = useToast();

  if (!room) return null;

  const handleConfirmBooking = () => {
    toast({
      title: 'Booking Confirmed!',
      description: `Your reservation for ${room.name} has been confirmed. Check your email for details.`,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-2xl">Reserve {room.name}</DialogTitle>
          <DialogDescription>
            Complete your luxury stay reservation
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="aspect-video rounded-lg overflow-hidden">
            <img
              src={`/src/assets/${room.image}`}
              alt={room.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center pb-3 border-b">
              <span className="text-muted-foreground">Room Type</span>
              <span className="font-semibold">{room.name}</span>
            </div>
            
            <div className="flex justify-between items-center pb-3 border-b">
              <span className="text-muted-foreground">Price per Night</span>
              <span className="font-semibold text-accent text-xl">${room.price}</span>
            </div>

            <div className="space-y-2">
              <span className="text-sm font-medium">Included Features:</span>
              <div className="grid grid-cols-2 gap-2">
                {room.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-accent" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-muted p-4 rounded-lg flex items-start gap-3">
            <Calendar className="h-5 w-5 text-accent mt-0.5" />
            <div className="text-sm">
              <p className="font-medium mb-1">Mock Booking</p>
              <p className="text-muted-foreground">
                This is a demonstration. In a real application, you would select dates,
                provide payment information, and receive a confirmation email.
              </p>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleConfirmBooking} className="gap-2">
            Confirm Booking
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
