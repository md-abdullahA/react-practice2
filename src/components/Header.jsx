import { useSelector, useDispatch } from "react-redux";
import { login, logout } from "../store/authSlice";

const Header = () => {
  const { isLoggedIn } = useSelector((state) => state.auth);
  const count = useSelector((state) => state.cart.items.length);
  const dispatch = useDispatch();

  return (
    <header
      style={{
        padding: "10px",
        background: "#333",
        color: "#fff",
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <h1>My Store</h1>
      <p>🛒 {count} items</p>
      {isLoggedIn ? (
        <button onClick={() => dispatch(logout())}>Logout</button>
      ) : (
        <button onClick={() => dispatch(login())}>Login</button>
      )}
    </header>
  );
};

export default Header;
