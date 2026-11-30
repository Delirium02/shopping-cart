import { useState } from "react";
import { useOutletContext } from "react-router";

function ProductCard({ item, addToCart, updateQuantity }) {
	const [quantity, setQuantity] = useState(0);

	const increaseQuantity = () => {
		setQuantity((prevQuantity) => (prevQuantity += 1));
	};

	const decreaseQuantity = () => {
		setQuantity((prevQuantity) => (
			prevQuantity >= 1 ? prevQuantity -= 1 : 0
		));
	};

	return (
		<div className="shop_card">
			<h4 className="shop_item-title">{item.title}</h4>
			<div className="shop_options">
				<div>
					<button className="shop_button" onClick={() => decreaseQuantity()}>-</button>
					<input className="shop_input" type="number" value={quantity} onChange={(e) => updateQuantity(item, item.quantity)}/>
					<button className="shop_button" onClick={() => increaseQuantity()}>+</button>
				</div>
				<p className="shop_item-price">${item.price.toFixed(2)}</p>
			</div>
			<div>
				<button
					className="shop_button"
					onClick={() => {
						addToCart(item);
					}}
				>
					Add To Cart
				</button>
			</div>
		</div>
	);
}

function Shop() {
	const {
		products,
		loading,
		cart,
		addToCart,
		removeFromCart,
		updateQuantity,
	} = useOutletContext();

	return (
		<div>
			<h1 className="shop_title">Shop</h1>
			<div className="shop_products">
				{loading === true ? (
					<p>Loading...</p>
				) : (
					products.map((item) => (
						<ProductCard
							updateQuantity={updateQuantity}
							addToCart={addToCart}
							item={item}
							key={item.id}
						/>
					))
				)}
			</div>
		</div>
	);
}

export default Shop;
