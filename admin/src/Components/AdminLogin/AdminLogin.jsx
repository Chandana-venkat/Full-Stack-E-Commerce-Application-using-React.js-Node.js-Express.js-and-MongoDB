
import React, { useState } from "react";
import { backend_url } from "../../App";

const AdminLogin = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch(`${backend_url}/admin/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (response.ok && data.success && data.token) {
                localStorage.setItem("admin-token", data.token);
                alert("Admin login successful!");

                window.location.href = "/addproduct";
            } else {
                alert(data.message || "Login failed");
            }

        } catch (error) {
            alert("Backend connection failed");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleLogin} style={{ padding: "30px", maxWidth: "400px" }}>
            <h2>Admin Login</h2>

            <input
                type="email"
                placeholder="Admin Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />

            <br /><br />

            <input
                type="password"
                placeholder="Admin Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
            />

            <br /><br />

            <button type="submit" disabled={loading}>
                {loading ? "Logging in..." : "Login"}
            </button>
        </form>
    );
};

export default AdminLogin;

