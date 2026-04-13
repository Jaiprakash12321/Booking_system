import { Link, useNavigate } from "react-router-dom";

function Navbar() {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    const logoutHandler = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    return (
        <nav style={{ padding: "15px", borderBottom: "1px solid #ddd" }}>
            <Link to="/" style={{ marginRight: "15px" }}>Home</Link>
            <Link to="/my-bookings" style={{ marginRight: "15px" }}>My Bookings</Link>
            <Link to="/admin" style={{ marginRight: "15px" }}>Admin</Link>

            {!token ? (
                <>
                    <Link to="/login" style={{ marginRight: "15px" }}>Login</Link>
                    <Link to="/register">Register</Link>
                </>
            ) : (
                <button onClick={logoutHandler}>Logout</button>
            )}
        </nav>
    );
}

export default Navbar;