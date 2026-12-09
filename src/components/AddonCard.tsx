
import QuantityControl from "./QuantityControl";

export interface Addon {
  id: string;
  name: string;
  price: number;
  image: string;
}

interface AddonCardProps {
  addon: Addon;
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
}

function AddonCard({
  addon,
  quantity,
  onIncrease,
  onDecrease,
}: AddonCardProps) {
  return (
    <article className="product-card">
      <img
        className="product-image"
        src={addon.image}
        alt={addon.name}
        loading="lazy"
      />

      <div className="product-card-info">
        <h3>{addon.name}</h3>
        <strong>${addon.price.toLocaleString()} each</strong>
      </div>

      <QuantityControl
        quantity={quantity}
        onIncrease={onIncrease}
        onDecrease={onDecrease}
      />

      <p className="card-subtotal">
        Subtotal: ${(addon.price * quantity).toLocaleString()}
      </p>
    </article>
  );
}

export default AddonCard;
