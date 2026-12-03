import { useOutletContext } from "react-router";

// maybe make a cart item component to display each item in the cart

function Cart() {
	const { cart, removeFromCart, updateQuantity } = useOutletContext();

	return (
		<div className="cart">
			<h1 className="cart_title">Your Cart</h1>
			{cart.length < 1 ? (
				<p className="cart_empty">Your cart is currently empty.</p>
			) : (
				<div className="cart_items">
					{cart.map((item) => (
						<div key={item.id} className="cart_card">
							<h2>{item.title}</h2>
							<p className="cart_item-quantity">
								Quantity: {item.quantity}
							</p>
						</div>
					))}
				</div>
			)}
			<h3 className="cart_total">
				Total: $
				{cart
					.reduce(
						(total, item) => total + item.quantity * item.price,
						0,
					)
					.toFixed(2)}
			</h3>
			<button
				className="cart_button"
				onClick={() =>
					cart.length === 0
						? alert("Your cart is empty!")
						: alert("Thank you for your purchase!")
				}
			>
				Checkout
			</button>
		</div>
	);
}

export default Cart;
