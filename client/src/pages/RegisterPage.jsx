import { useState } from 'react';
import {
    Link,
    useNavigate,
} from 'react-router-dom';

import { apiRequest } from '../lib/api.js';

export default function RegisterPage() {
    const [form, setForm] = useState({
        email: '',
        password: '',
    });

    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);

    const navigate = useNavigate();

    function update(event) {
        setForm({
            ...form,
            [event.target.name]: event.target.value,
        });
    }

    async function submit(event) {
        event.preventDefault();

        setError('');
        setBusy(true);

        try {
            await apiRequest(
                '/auth/register',
                {
                    method: 'POST',
                    body: form,
                }
            );

            // Login after successful registration.
            const result = await apiRequest(
                '/auth/login',
                {
                    method: 'POST',
                    body: form,
                }
            );

            const token =
                result.access_token ||
                result.accessToken ||
                result.token;

            if (!token) {
                throw new Error(
                    'Account created, but no access token was returned. Please sign in.'
                );
            }

            localStorage.setItem('token', token);

            navigate('/', { replace: true });

        } catch (err) {
            setError(err.message);
        } finally {
            setBusy(false);
        }
    }

    return (
        <section className="auth-page">

            <p className="eyebrow">JOIN THE COMMUNITY</p>

            <h1>
                Create account<span className="heading-period">.</span>
            </h1>

            <form
                className="auth-form"
                onSubmit={submit}
            >

                <label>
                    Email

                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={update}
                        autoComplete="email"
                        required
                    />
                </label>

                <label>
                    Password

                    <input
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={update}
                        autoComplete="new-password"
                        minLength="8"
                        required
                    />
                </label>

                {error && (
                    <p className="form-error" role="alert">
                        {error}
                    </p>
                )}

                <button
                    className="button button-dark"
                    type="submit"
                    disabled={busy}
                >
                    {busy ? 'Creating account…' : 'Create account'}
                </button>

            </form>

            <p className="auth-switch">
                Already registered?{' '}
                <Link to="/login">
                    Sign in
                </Link>
            </p>

        </section>
    );
}