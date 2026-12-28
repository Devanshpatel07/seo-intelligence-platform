import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";

function Register() {
    const navigate = useNavigate();

    const [formDate, setFormDate] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (event) => {
        setFormDate({
            ...formDate,
            [event.target.name]: event.target.value
        });

    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");
        setLoading(true);

        try {
            await registerUser(formDate);
            navigate("/dashboard");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Register fail . please try again."
            );

        } finally {
            setLoading(false);
        }
    };
    return (
        <div style={style.container}>
            <form onSubmit={handleSubmit} style={style.card}>
                <h1>SEO Intelligence</h1>
                <h2>Create Account</h2>

                <p>Start improving your website SEO</p>

                {error && <p style={style.error}>{error}</p>}


                <input
                    type="text"
                    name="name"
                    placeholder="Full name"
                    value={formDate.name}
                    onChange={handleChange}
                    required
                    minLength={2}
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formDate.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password (minium 8 Character)"
                    value={formDate.password}
                    onChange={handleChange}
                    minLength={8}
                    maxLength={72}
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Creating Account..." : "Register"}
                </button>

                <p>Already have an account ? <Link to="/login">Login</Link></p>
            </form>
        </div>
    );
}

const style = {
    container: {
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f1f5f9",
        padding: "20px"
    },
    card: {
        width: "100%",
        maxWidth: "420px",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        background: "white",
        padding: "32px",
        borderRadius: "14px",
        boxShadow: "0 5px 25px rgba(0 ,0 , 0,  0.08)"
    },
    error: {
        color: "red"
    }
};

export default Register;