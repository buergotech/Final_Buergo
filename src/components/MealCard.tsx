
export interface Meal {
  id: string;
  name: string;
  price: number;
  image: string;
}

interface MealCardProps {
  meal: Meal;
  quantity: number;
  onQuantityChange: (quantity: number) => void;
}

function MealCard({
  meal,
  quantity,
  onQuantityChange,
}: MealCardProps) {
  return (
    <article className="product-card">
      <img
        className="product-image"
        src={meal.image}
        alt={meal.name}
        loading="lazy"
      />

      <div className="product-card-info">
        <h3>{meal.name}</h3>
        <strong>${meal.price.toLocaleString()} per person</strong>
      </div>

      <label className="meal-input-label">
        Number of attendees

        <input
          type="number"
          min="0"
          step="1"
          value={quantity}
          onChange={(event) => {
            const value = Math.max(
              0,
              Math.floor(Number(event.target.value) || 0)
            );

            onQuantityChange(value);
          }}
        />
      </label>

      <p className="card-subtotal">
        Subtotal: ${(meal.price * quantity).toLocaleString()}
      </p>
    </article>
  );
}

export default MealCard;
