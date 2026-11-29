import { useState } from "react";
import { useOutletContext } from "react-router";

function ProductCard() {
	const { cart, addToCart } = useOutletContext();

	const [quantity, setQuantity] = useState(0);

	const handleQuantity = () => {};

	return (
		<div className="shop_card" key={item.id}>
			<h4 className="shop_item-title">{item.title}</h4>
			<div className="shop_options">
				<div>
					<button className="shop_button">-</button>
					<input className="shop_input" type="number" />
					<button className="shop_button">+</button>
				</div>
				<p className="shop_item-price">${item.price.toFixed(2)}</p>
			</div>
			<div>
				<button
					className="shop_button"
					onClick={() => {
						addToCart(item);

						console.log(cart);
					}}
				>
					Add To Cart
				</button>
			</div>
		</div>
	);
}

function Shop() {
	const { products, loading, removeFromCart, updateQuantity } = useOutletContext();

	return (
		<div>
			<h1 className="shop_title">Shop</h1>
			<div className="shop_products">
				{loading === true ? (
					<p>Loading...</p>
				) : (
					products.map((item) => <ProductCard />)
				)}
			</div>
		</div>
	);
}

export default Shop;
