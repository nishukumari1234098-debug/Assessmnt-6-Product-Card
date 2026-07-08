function CheckoutModal({ closeModal }) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Checkout</h2>

        <p>Your order is ready to place </p>

        <button>Confirm Order</button>

        <button className="close" onClick={closeModal}>
          Close
        </button>
      </div>
    </div>
  );
}

export default CheckoutModal;
