import { useState } from 'react';

import { apiRequest } from '../lib/api.js';
import ProtectedRoute from '../components/ProtectedRoute.jsx';

const SPACES = [
    'Quiet Study Room',
    'Group Study Room',
    'Computer Workspace',
];

function BookingForm() {
    const [form, setForm] = useState({
        space: '',
        date: '',
        startTime: '',
        endTime: '',
    });

    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [busy, setBusy] = useState(false);

    function update(event) {
        setForm({
            ...form,
            [event.target.name]: event.target.value,
        });
    }

    async function submit(event) {
        event.preventDefault();

        setError('');
        setMessage('');

        if (form.endTime <= form.startTime) {
            setError(
                'End time must be later than start time.'
            );
            return;
        }

        setBusy(true);

        try {
            await apiRequest(
                '/spaces/bookings',
                {
                    method: 'POST',
                    body: form,
                    auth: true,
                }
            );

            setMessage(
                'Your space booking request has been submitted.'
            );

            setForm({
                space: '',
                date: '',
                startTime: '',
                endTime: '',
            });

        } catch (err) {
            setError(err.message);
        } finally {
            setBusy(false);
        }
    }

    return (
        <section className="auth-page booking-page">

            <p className="eyebrow">MAKE ROOM TO FOCUS</p>

            <h1>
                Book a space<span className="heading-period">.</span>
            </h1>

            <p className="section-intro">
                Choose a space and the time that works for you.
            </p>

            <form
                className="auth-form"
                onSubmit={submit}
            >

                <label>
                    Space

                    <select
                        name="space"
                        value={form.space}
                        onChange={update}
                        required
                    >
                        <option value="">
                            Choose a space
                        </option>

                        {SPACES.map((space) => (
                            <option
                                value={space}
                                key={space}
                            >
                                {space}
                            </option>
                        ))}
                    </select>
                </label>

                <label>
                    Date

                    <input
                        type="date"
                        name="date"
                        value={form.date}
                        onChange={update}
                        min={new Date().toISOString().slice(0, 10)}
                        required
                    />
                </label>

                <div className="time-fields">

                    <label>
                        Start time

                        <input
                            type="time"
                            name="startTime"
                            value={form.startTime}
                            onChange={update}
                            required
                        />
                    </label>

                    <label>
                        End time

                        <input
                            type="time"
                            name="endTime"
                            value={form.endTime}
                            onChange={update}
                            required
                        />
                    </label>

                </div>

                {error && (
                    <p className="form-error" role="alert">
                        {error}
                    </p>
                )}

                {message && (
                    <p className="form-success" role="status">
                        {message}
                    </p>
                )}

                <button
                    className="button button-dark"
                    type="submit"
                    disabled={busy}
                >
                    {busy
                        ? 'Submitting…'
                        : 'Submit booking request'}
                </button>

            </form>

        </section>
    );
}

export default function SpaceBookingPage() {
    return (
        <ProtectedRoute>
            <BookingForm />
        </ProtectedRoute>
    );
}