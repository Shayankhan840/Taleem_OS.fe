import React, { useState } from 'react';

const defaultUser = {
    email: 'shayan@example.com',
    photo:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80',
};

export default function profilePage() {
    const [user, setUser] = useState(defaultUser);
    const [isEditingEmail, setIsEditingEmail] = useState(false);
    const [emailInput, setEmailInput] = useState(defaultUser.email);

    const handlePhotoChange = (event) => {
        const file = event.target.files?.[0];
        if (!file) return;

    //     const reader = new FileReader();
    //     reader.onload = () => {
    //         setUser((prevUser) => ({
    //             ...prevUser,
    //             photo: reader.result,
    //         }));
    //     };
    //     reader.readAsDataURL(file);
     };

    const handleEmailSave = () => {
        const trimmedEmail = emailInput.trim();
        if (!trimmedEmail) return;

        setUser((prevUser) => ({
            ...prevUser,
            email: trimmedEmail,
        }));
        setIsEditingEmail(false);
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-50 via-slate-50 to-slate-100 p-6 font-sans">
            <div className="w-full max-w-3xl rounded-[20px] bg-white p-8 shadow-[0_12px_30px_rgba(15,23,42,0.12)]">
                <div className="flex flex-wrap items-center gap-7">
                    <div className="flex flex-col items-center gap-3">
                        <img
                            src={user.photo}
                            alt="User profile"
                            className="h-40 w-40 rounded-full border-4 border-indigo-100 bg-slate-100 object-cover shadow-[0_10px_20px_rgba(79,70,229,0.15)]"
                        />
                        <label className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-indigo-600 bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500">
                            <input type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
                            Edit Photo
                        </label>
                    </div>

                    <div className="min-w-[220px] flex-1">
                        <h2 className="mb-4 text-3xl font-bold text-slate-900">{user.name}</h2>

                        {isEditingEmail ? (
                            <div className="flex flex-col gap-3">
                                <input
                                    type="email"
                                    value={emailInput}
                                    onChange={(event) => setEmailInput(event.target.value)}
                                    placeholder="Enter your email"
                                    className="w-full box-border rounded-xl border border-slate-300 bg-white px-4 py-3 text-[15px] text-slate-700 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                                />
                                <div className="flex flex-wrap gap-2.5">
                                    <button
                                        className="rounded-xl bg-emerald-500 px-4 py-2.5 font-semibold text-white transition hover:bg-emerald-400"
                                        onClick={handleEmailSave}
                                    >
                                        Save
                                    </button>
                                    <button
                                        className="rounded-xl bg-slate-200 px-4 py-2.5 font-semibold text-slate-800 transition hover:bg-slate-300"
                                        onClick={() => {
                                            setEmailInput(user.email);
                                            setIsEditingEmail(false);
                                        }}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5">
                                <span className="break-all text-base text-slate-700">{user.email}</span>
                                <button
                                    className="rounded-xl bg-indigo-100 px-4 py-2.5 font-semibold text-indigo-900 transition hover:bg-indigo-200"
                                    onClick={() => setIsEditingEmail(true)}
                                >
                                    Edit Email
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

