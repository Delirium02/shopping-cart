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
							<div className="cart_img-container"><img src={item.image} alt={item.title} className="cart_img" /></div>
							<div className="cart_item-info">
								<p className="cart_item-quantity">
									Quantity: {item.quantity}
								</p>
								<p className="cart_item-price">
									Price: $
									{(item.price * item.quantity).toFixed(1)}
								</p>
							</div>
							<div className="cart_item-buttons">
								<div className="cart_add-reduce">
									<button
										className="cart_button"
										onClick={() => {
											if (item.quantity >= 2) {
												updateQuantity(
													item.id,
													item.quantity - 1,
												);
											}
										}}
									>
										-
									</button>
									<button
										className="cart_button"
										onClick={() =>
											updateQuantity(
												item.id,
												item.quantity + 1,
											)
										}
									>
										+
									</button>
								</div>
								<button
									className="cart_button"
									onClick={() => removeFromCart(item.id)}
								>
									Remove
								</button>
							</div>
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
				className="cart_button cart_checkout-button"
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
