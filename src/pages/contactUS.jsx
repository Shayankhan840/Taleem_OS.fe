
import React, { useState } from "react";
import { toast } from 'react-toastify'
import submitContactUsForm from '../services/contactUs.service.js'
import validator from '../utils/responseStatuses.js'
const Contact = () => {
    const formFields = { name: '', email: '', message: '' };
    const [Form, setForm] = useState(formFields);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = {
            name: Form.name,
            email: Form.email,
            message: Form.message,
        };
        const res = await submitContactUsForm(formData);
        console.log("mei hu res:", res);
        console.log("mei hu response:", res.status);
        console.log(res.errorStatus);
        if (res.errorStatus == true) {
            return validator(res.status, toast.error);
        }

        toast.success("form submitted successfully");
    };

    const handleChange = (field, value) => {
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10 pt-24">
            <div className="max-w-5xl w-full bg-white shadow-2xl rounded-3xl overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2">
                    <div className="bg-[#042e1f] text-white p-10 sm:p-12">
                        <div className="mb-8 text-center md:text-left">
                            <h1 className="text-4xl font-bold tracking-tight">Contact Us</h1>
                            <p className="mt-4 text-slate-200 leading-relaxed">
                                Have a question about the TaleemOS, plz contact US our team will reply in shortly
                            </p>
                        </div>
                        <div className="space-y-6 text-sm text-slate-100">
                            <div>
                                <h2 className="font-semibold">Email</h2>
                                <p>support@TaleemOS.com</p>
                            </div>
                            <div>
                                <h2 className="font-semibold">Phone</h2>
                                <p>03366199977</p>
                            </div>
                            <div>
                                <h2 className="font-semibold">Address</h2>
                                <p>123 TaleemOS, Dera ghazi khan, 32200</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-6 sm:p-12">
                        <form onSubmit={handleSubmit} className="space-y-6 max-w-xl mx-auto">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-slate-700">
                                    Name
                                </label>
                                <input
                                    id="name"
                                    type="text"
                                    value={Form.name}
                                    onChange={(e) => handleChange('name', e.target.value)}
                                    placeholder="Your full name"
                                    className="mt-2 block w-full rounded-2xl border border-slate-300 px-4 py-3 text-slate-900 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                                    Email
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    value={Form.email}
                                    onChange={(e) => handleChange('email', e.target.value)}
                                    placeholder="you@example.com"
                                    className="mt-2 block w-full rounded-2xl border border-slate-300 px-4 py-3 text-slate-900 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
                                />
                            </div>



                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-slate-700">
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    rows="5"
                                    value={Form.message}
                                    onChange={(e) => handleChange('message', e.target.value)}
                                    placeholder="Tell us more about your problem"
                                    className="mt-2 block w-full rounded-2xl border border-slate-300 px-4 py-3 text-slate-900 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full rounded-2xl bg-green-900 px-5 py-3 text-white text-sm font-semibold transition hover:bg-green-700"
                            >
                                Submit
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
