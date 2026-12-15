import { useEffect, useState } from "react";
import {
    getCurrentUser,
    getProfileImage,
    updateProfile,
    updateProfileImage,
} from "../services/users";
import type { User } from "../types";
import "./Profile.css";

export default function Profile() {
    const [user, setUser] = useState<User | null>(null);

    const [name, setName] = useState("");
    const [weight, setWeight] = useState("");
    const [height, setHeight] = useState("");

    const [profileImage, setProfileImage] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        let imageUrl: string | null = null;
        let cancelled = false;

        async function loadProfile() {
            try {
                const data = await getCurrentUser();

                if (cancelled) return;

                setUser(data);
                setName(data.name);
                setWeight(String(data.weight_kg));
                setHeight(String(data.height_cm));

                try {
                    const image = await getProfileImage();

                    if (!cancelled) {
                        imageUrl = URL.createObjectURL(image);
                        setProfileImage(imageUrl);
                    }
                } catch {
                    // O usuário ainda pode não ter uma foto.
                }
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Erro ao carregar perfil."
                );
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadProfile();

        return () => {
            cancelled = true;

            if (imageUrl) {
                URL.revokeObjectURL(imageUrl);
            }
        };
    }, []);

    async function handleSaveProfile(
        event: React.FormEvent<HTMLFormElement>
    ) {
        event.preventDefault();

        setSaving(true);
        setError("");
        setMessage("");

        try {
            await updateProfile({
                name,
                weight_kg: Number(weight),
                height_cm: Number(height),
            });

            const updatedUser = await getCurrentUser();

            setUser(updatedUser);
            setName(updatedUser.name);
            setWeight(String(updatedUser.weight_kg));
            setHeight(String(updatedUser.height_cm));

            setMessage("Perfil atualizado com sucesso!");
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Erro ao atualizar perfil."
            );
        } finally {
            setSaving(false);
        }
    }

    async function handleImageChange(
        event: React.ChangeEvent<HTMLInputElement>
    ) {
        const file = event.target.files?.[0];

        if (!file) return;

        setError("");
        setMessage("");

        if (file.type !== "image/jpeg") {
            setError("Selecione uma imagem JPEG.");
            event.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError("A imagem deve ter no máximo 5 MB.");
            event.target.value = "";
            return;
        }

        try {
            await updateProfileImage(file);

            const image = await getProfileImage();
            const newImageUrl = URL.createObjectURL(image);

            setProfileImage((current) => {
                if (current) URL.revokeObjectURL(current);
                return newImageUrl;
            });

            setMessage("Foto de perfil atualizada!");
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Erro ao atualizar foto."
            );
        }

        event.target.value = "";
    }

    if (loading) {
        return <p>Carregando perfil...</p>;
    }

    if (!user) {
        return <p>{error || "Não foi possível carregar o perfil."}</p>;
    }

    return (
        <div className="profile-page">
            <div className="profile-header">
                <h1>Meu perfil</h1>
                <p>Gerencie suas informações pessoais.</p>
            </div>

            <section className="profile-card">
                <div className="profile-photo-section">
                    <div className="profile-avatar">
                        {profileImage ? (
                            <img src={profileImage} alt="Foto de perfil" />
                        ) : (
                            <span>
                                {user.name.charAt(0).toUpperCase()}
                            </span>
                        )}
                    </div>

                    <div>
                        <h2>{user.name}</h2>
                        <p>{user.email}</p>

                        <label className="profile-upload-button">
                            Alterar foto
                            <input
                                type="file"
                                accept="image/jpeg"
                                onChange={handleImageChange}
                            />
                        </label>
                    </div>
                </div>

                <div className="profile-divider" />

                <form onSubmit={handleSaveProfile}>
                    <h2>Dados pessoais</h2>

                    <label htmlFor="profile-name">Nome</label>
                    <input
                        id="profile-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />

                    <label htmlFor="profile-email">E-mail</label>
                    <input
                        id="profile-email"
                        type="email"
                        value={user.email}
                        disabled
                    />

                    <div className="profile-fields">
                        <div>
                            <label htmlFor="profile-weight">
                                Peso (kg)
                            </label>
                            <input
                                id="profile-weight"
                                type="number"
                                step="0.1"
                                min="0.1"
                                value={weight}
                                onChange={(e) => setWeight(e.target.value)}
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="profile-height">
                                Altura (cm)
                            </label>
                            <input
                                id="profile-height"
                                type="number"
                                step="0.1"
                                min="0.1"
                                value={height}
                                onChange={(e) => setHeight(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    {error && (
                        <p className="profile-error">{error}</p>
                    )}

                    {message && (
                        <p className="profile-success">{message}</p>
                    )}

                    <button type="submit" disabled={saving}>
                        {saving ? "Salvando..." : "Salvar alterações"}
                    </button>
                </form>
            </section>
        </div>
    );
}
