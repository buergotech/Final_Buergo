
import QuantityControl from "./QuantityControl";

export interface Room {
  id: string;
  name: string;
  capacity: number;
  price: number;
  image: string;
}

interface RoomCardProps {
  room: Room;
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
}

function RoomCard({
  room,
  quantity,
  onIncrease,
  onDecrease,
}: RoomCardProps) {
  return (
    <article className="product-card">
      <img
        className="product-image"
        src={room.image}
        alt={room.name}
        loading="lazy"
      />

      <div className="product-card-info">
        <h3>{room.name}</h3>
        <p>Capacity: {room.capacity} people</p>
        <strong>${room.price.toLocaleString()} per room</strong>
      </div>

      <QuantityControl
        quantity={quantity}
        onIncrease={onIncrease}
        onDecrease={onDecrease}
      />

      <p className="card-subtotal">
        Subtotal: ${(room.price * quantity).toLocaleString()}
      </p>
    </article>
  );
}

export default RoomCard;
