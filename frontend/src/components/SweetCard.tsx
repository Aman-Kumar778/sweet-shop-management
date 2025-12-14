export default function SweetCard({ sweet, onPurchase }: any) {
  return (
    <div style={styles.card}>
      <h3>{sweet.name}</h3>
      <p>Category: {sweet.category}</p>
      <p>₹{sweet.price}</p>
      <p>Stock: {sweet.quantity}</p>

      <button
        disabled={sweet.quantity === 0}
        onClick={() => onPurchase(sweet.id)}
      >
        {sweet.quantity === 0 ? "Out of Stock" : "Purchase"}
      </button>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "15px",
    width: "220px",
    background: "#fafafa",
  },
};
