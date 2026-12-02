import { useState, useEffect } from "react";
import { Outlet } from "react-router";
import Navbar from "./components/Navbar.jsx";

function App() {
  // State for the shopping cart
	const [cart, setCart] = useState([]);

	const addToCart = (item) => {
		const existingItem = cart.some((cartItem) => cartItem.id === item.id);
		if (existingItem) {
			setCart((prevCart) =>
				prevCart.map((cartItem) =>
					cartItem.id === item.id
						? { ...cartItem, quantity: cartItem.quantity + item.quantity }
						: cartItem
				)
			);
		} else {
			setCart((prevCart) => [...prevCart, item]);
		}
	};

	const removeFromCart = (itemId) => {
		setCart((prevCart) => prevCart.filter((item) => item.id !== itemId));
	};

	const updateQuantity = (itemId, quantity) => {
		setCart((prevCart) =>
			prevCart.map((item) => (
				item.id === itemId ? { ...item, quantity } : item
			))
    );
	};

  // Fetch products from the API
	const [products, setProducts] = useState([]);
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		async function fetchProducts() {
			setLoading(true);
			try {
				const response = await fetch(
					"https://fakestoreapi.com/products",
				);
				if (!response.ok) throw new Error(response.status);
				const data = await response.json();
				setProducts(data);
				console.log(data);
			} catch (error) {
				console.error("Failed to load products:", error);
			} finally {
				setLoading(false);
			}
		}
		fetchProducts();
	}, []);

	return (
		<div className="App">
			<Navbar cart={cart} />
			<Outlet context={{ products, loading, cart, addToCart, removeFromCart, updateQuantity }} />
		</div>
	);
}

export default App;
