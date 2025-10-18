import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { rooms, Room } from '@/data/rooms';
import { RoomCard } from '@/components/RoomCard';
import { BookingModal } from '@/components/BookingModal';

const Rooms = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleReserve = (room: Room) => {
    if (!isAuthenticated) {
      navigate('/auth');
      return;
    }
    
    setSelectedRoom(room);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Choose Your <span className="text-accent">Perfect Room</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our collection of meticulously designed rooms and suites, each offering
            a unique blend of luxury and comfort.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <div key={room.id} className="animate-slide-up">
              <RoomCard room={room} onReserve={handleReserve} />
            </div>
          ))}
        </div>

        {!isAuthenticated && (
          <div className="mt-12 text-center p-6 bg-muted/50 rounded-lg">
            <p className="text-muted-foreground">
              Please{' '}
              <button
                onClick={() => navigate('/auth')}
                className="text-accent hover:underline font-semibold"
              >
                sign in
              </button>{' '}
              to make a reservation
            </p>
          </div>
        )}
      </div>

      <BookingModal
        room={selectedRoom}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </div>
  );
};

export default Rooms;
