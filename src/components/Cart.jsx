import { useOutletContext } from "react-router";

// maybe make a cart item component to display each item in the cart

function Cart() {
	const { cart, removeFromCart, updateQuantity } = useOutletContext();

	return (
		<div className="cart">
			<h1 className="cart_title">Your Cart</h1>
			{cart.length < 1 ? (
				<p>Your cart is currently empty.</p>
			) : (
				<div className="shop_card">
					{cart.map((item) => (
						<div>
							<h2>{item.title}</h2>
							<p>({item.quantity})</p>
						</div>
					))}
				</div>
			)}
			<button>Checkout</button>
		</div>
	);
}

export default Cart;
