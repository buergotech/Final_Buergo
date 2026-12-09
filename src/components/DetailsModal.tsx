export interface SelectedItem {
  id: string;
  name: string;
  type: string;
  price: number;
  quantity: number;
}

interface DetailsModalProps {
  items: SelectedItem[];
  total: number;
  onClose: () => void;
}

function DetailsModal({
  items,
  total,
  onClose,
}: DetailsModalProps) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <section
        className="details-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <h2>Expense Summary</h2>
            <p>Review your conference selections</p>
          </div>

          <button
            className="modal-close"
            onClick={onClose}
            aria-label="Close details"
          >
            ×
          </button>
        </div>

        {items.length === 0 ? (
          <p className="empty-summary">
            You haven't selected any items yet.
          </p>
        ) : (
          <div className="summary-table-wrapper">
            <table className="summary-table">
              <thead>
                <tr>
                  <th>Selection Type</th>
                  <th>Unit Cost</th>
                  <th>Quantity</th>
                  <th>Subtotal</th>
                </tr>
              </thead>

              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <strong>{item.name}</strong>
                      <small>{item.type}</small>
                    </td>
                    <td>${item.price.toLocaleString()}</td>
                    <td>{item.quantity}</td>
                    <td>
                      ${(item.price * item.quantity).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="modal-total">
          <span>Total Estimated Expenses</span>
          <strong>${total.toLocaleString()}</strong>
        </div>

        <button className="modal-done-button" onClick={onClose}>
          Done
        </button>
      </section>
    </div>
  );
}

export default DetailsModal;