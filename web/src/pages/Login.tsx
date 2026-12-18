import { useState } from "react";
import { login } from "../services/auth";
import { useNavigate, Link } from "react-router-dom";
import "./Auth.css";

export default function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setMessage("");
        setLoading(true);

        try {
            const result = await login({
                email,
                password,
            });

            localStorage.setItem("token", result.token);
            navigate("/workouts");
        } catch (error) {
            setMessage(
                error instanceof Error
                    ? error.message
                    : "Erro ao realizar login."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="auth-page">
            <div className="auth-card">
                <img
                    src="/orbe-logo.jpeg"
                    alt="Logo ORBE"
                    className="auth-logo"
                />
                <p className='auth-subtitle-1'>
                    ORBE
                </p>


                <p className="auth-subtitle-2">
                    Organização, Bem-estar, Evolução
                </p>

                <h2>Bem-vindo de volta</h2>
                <p className="auth-description">
                    Entre na sua conta para continuar.
                </p>

                <form onSubmit={handleSubmit}>
                    <label>E-mail</label>
                    <input
                        type="email"
                        placeholder="Digite seu e-mail"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        required
                    />

                    <label>Senha</label>
                    <input
                        type="password"
                        placeholder="Digite sua senha"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        required
                    />

                    {message && (
                        <p className="auth-error">{message}</p>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading ? "Entrando..." : "Entrar"}
                    </button>
                </form>

                <p className="auth-footer">
                    Ainda não tem uma conta? <Link to="/register">Cadastre-se</Link>
                </p>
            </div>
        </main>
    );
}
