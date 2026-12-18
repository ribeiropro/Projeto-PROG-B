import { useState } from "react";
import { register } from "../services/auth";
import { Link } from "react-router-dom";
import "./Auth.css";

export default function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [weight, setWeight] = useState("");
    const [height, setHeight] = useState("");

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setMessage("");
        setLoading(true);

        try {
            await register({
                name,
                email,
                password,
                weight_kg: Number(weight),
                height_cm: Number(height),
            });

            setMessage("Cadastro realizado com sucesso!");
        } catch (error) {
            setMessage(
                error instanceof Error
                    ? error.message
                    : "Erro ao realizar cadastro."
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

                <h2>Criar sua conta</h2>
                <p className="auth-description">
                    Preencha seus dados para começar.
                </p>

                <form onSubmit={handleSubmit}>
                    <label>Nome</label>
                    <input
                        type="text"
                        placeholder="Digite seu nome"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        required
                    />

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
                        placeholder="Crie uma senha"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        required
                    />

                    <label>Peso (kg)</label>
                    <input
                        type="number"
                        placeholder="Ex.: 70"
                        value={weight}
                        onChange={(event) => setWeight(event.target.value)}
                        min="0.1"
                        step="0.1"
                        required
                    />

                    <label>Altura (cm)</label>
                    <input
                        type="number"
                        placeholder="Ex.: 180"
                        value={height}
                        onChange={(event) => setHeight(event.target.value)}
                        min="1"
                        required
                    />

                    {message && (
                        <p className="auth-success">{message}</p>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading ? "Cadastrando..." : "Criar conta"}
                    </button>
                </form>

                <p className="auth-footer">
                    Já possui uma conta? <Link to="/login">Entrar</Link>
                </p>
            </div>
        </main>
    );
}
