import { useState } from 'react';
import {
    Link,
    useLocation,
    useNavigate,
} from 'react-router-dom';

import { apiRequest } from '../lib/api.js';

export default function LoginPage() {
    const [form, setForm] = useState({
        email: '',
        password: '',
    });

    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);

    const navigate = useNavigate();
    const location = useLocation();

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
                    'The server did not return an access token.'
                );
            }

            localStorage.setItem('token', token);

            navigate(
                location.state?.from?.pathname || '/',
                { replace: true }
            );

        } catch (err) {
            setError(err.message);
        } finally {
            setBusy(false);
        }
    }

    return (
        <section className="auth-page">

            <p className="eyebrow">WELCOME BACK</p>

            <h1>
                Sign in<span className="heading-period">.</span>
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
                        autoComplete="current-password"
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
                    {busy ? 'Signing in…' : 'Sign in'}
                </button>

            </form>

            <p className="auth-switch">
                New to Open Shelf?{' '}
                <Link to="/register">
                    Create an account
                </Link>
            </p>

        </section>
    );
}