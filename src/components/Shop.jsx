import { useState } from "react";
import { useOutletContext } from "react-router";

function ProductCard({ item, addToCart }) {
	const [quantity, setQuantity] = useState(0);

	const increaseQuantity = () => {
		setQuantity((prevQuantity) => prevQuantity + 1);
	};

	const decreaseQuantity = () => {
		setQuantity((prevQuantity) =>
			prevQuantity >= 1 ? prevQuantity - 1 : 0,
		);
	};

	return (
		<div className="shop_card">
			<div className="shop_img-container">
				<p className="shop_item-category">{item.category.toUpperCase()}</p>
				<img src={item.image} className="shop_img" />
			</div>
			<h4 className="shop_item-title">{item.title}</h4>
			<div className="shop_options">
				<div>
					<button className="shop_button" onClick={decreaseQuantity}>
						-
					</button>
					<input
						className="shop_input"
						type="text"
						value={quantity}
						onChange={(e) =>
							setQuantity(parseInt(e.target.value) || 0)
						}
					/>
					<button className="shop_button" onClick={increaseQuantity}>
						+
					</button>
				</div>
				<p className="shop_item-price">${item.price.toFixed(2)}</p>
			</div>
			<div>
				<button
					className="shop_button shop_add-to-cart"
					onClick={() => {
						addToCart({ ...item, quantity });
						setQuantity(0);
					}}
				>
					Add To Cart
				</button>
			</div>
		</div>
	);
}

function Shop() {
	const { products, loading, addToCart } = useOutletContext();

	return (
		<div>
			<h1 className="shop_title">Shop</h1>
			<div className="shop_products">
				{loading === true ? (
					<p className="shop_loading">Loading...</p>
				) : (
					products.map((item) => (
						<ProductCard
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
