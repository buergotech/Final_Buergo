
interface QuantityControlProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
}

function QuantityControl({
  quantity,
  onIncrease,
  onDecrease,
}: QuantityControlProps) {
  return (
    <div className="quantity-control">
      <button
        type="button"
        onClick={onDecrease}
        disabled={quantity === 0}
        aria-label="Decrease quantity"
      >
        −
      </button>

      <span>{quantity}</span>

      <button
        type="button"
        onClick={onIncrease}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}

export default QuantityControl;
