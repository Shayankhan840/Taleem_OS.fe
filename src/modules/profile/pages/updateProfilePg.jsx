import { useState } from "react";
import { updateUser } from '../services/profile.service.js';

const getCurrentUserId = () => {
    try {
        const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
        return storedUser?.id || storedUser?._id || storedUser?.userId || "";
    } catch (error) {
        return "";
    }
};

const countryOptions = [
    { name: "Pakistan", code: "PK", dialCode: "+92" },
    { name: "United States", code: "US", dialCode: "+1" },
    { name: "United Kingdom", code: "GB", dialCode: "+44" },
    { name: "United Arab Emirates", code: "AE", dialCode: "+971" },
    { name: "Saudi Arabia", code: "SA", dialCode: "+966" },
    { name: "Canada", code: "CA", dialCode: "+1" },
    { name: "Australia", code: "AU", dialCode: "+61" },
    { name: "India", code: "IN", dialCode: "+91" },
    { name: "Bangladesh", code: "BD", dialCode: "+880" },
    { name: "Germany", code: "DE", dialCode: "+49" },
    { name: "France", code: "FR", dialCode: "+33" },
    { name: "Turkey", code: "TR", dialCode: "+90" },
];

const initialForm = {
    fullName: "",
    country: "Pakistan",
    countryCode: "+92",
    phoneNumber: "",
    city: "",
};

const getCountryByName = (countryName) =>
    countryOptions.find((item) => item.name === countryName) || null;

const getCountryByDialCode = (dialCode) =>
    countryOptions.find((item) => item.dialCode === dialCode) || null;

const updateUserFunction = async (payload) => {
    try {
        const filteredPayload = {
            ...payload,
            userId: payload.userId || getCurrentUserId(),
            fullName: payload.fullName?.trim() || "",
            city: payload.city?.trim() || "",
            phoneNumber: (payload.phoneNumber || "").replace(/\D/g, ""),
        };

        return await updateUser(filteredPayload);
    } catch (error) {
        console.error("Failed to update profile:", error);
        throw error;
    }
};

const UpdateProfilePage = () => {
    const [formData, setFormData] = useState(initialForm);

    const handleChange = (event) => {
        const { name, value } = event.target;

        if (name === "country") {
            const selectedCountry = getCountryByName(value);
            setFormData((prev) => ({
                ...prev,
                country: value,
                countryCode: selectedCountry ? selectedCountry.dialCode : prev.countryCode,
            }));
            return;
        }

        if (name === "countryCode") {
            const selectedCountry = getCountryByDialCode(value);
            setFormData((prev) => ({
                ...prev,
                countryCode: value,
                country: selectedCountry ? selectedCountry.name : prev.country,
            }));
            return;
        }

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        const payload = {
            ...formData,
            userId: getCurrentUserId(),
            fullName: formData.fullName.trim(),
            city: formData.city.trim(),
            phoneNumber: formData.phoneNumber.replace(/\D/g, ""),
        };

        if (!payload.fullName || !payload.city || !payload.phoneNumber) {
            alert("Please fill in all required profile fields.");
            return;
        }

        try {
            await updateUserFunction(payload);
            alert("Profile updated successfully!");
        } catch (error) {
            console.error("Profile update failed:", error);
            alert("Failed to update profile. Please try again.");
        }
    };

    return (
        <div className="mx-auto max-w-5xl px-6 py-8">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="mb-8 text-3xl font-bold text-slate-900">Update Profile</h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid gap-5 md:grid-cols-2">
                        <div className="md:col-span-2">
                            <label htmlFor="fullName" className="mb-2 block text-sm font-semibold text-slate-700">
                                Full Name
                            </label>
                            <input
                                id="fullName"
                                name="fullName"
                                type="text"
                                value={formData.fullName}
                                onChange={handleChange}
                                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-800 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="country" className="block text-sm font-semibold text-slate-700">
                            Country
                        </label>
                        <select
                            id="country"
                            name="country"
                            value={formData.country}
                            onChange={handleChange}
                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-800 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        >
                            {countryOptions.map((item) => (
                                <option key={item.code} value={item.name}>
                                    {item.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-slate-700">Phone Number</label>
                        <div className="flex items-center gap-3">
                            <select
                                name="countryCode"
                                value={formData.countryCode}
                                onChange={handleChange}
                                className="w-39 rounded-xl border border-slate-300 bg-white px-3 py-3 text-base text-slate-800 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            >
                                {countryOptions.map((item) => (
                                    <option key={`${item.code}-${item.dialCode}`} value={item.dialCode}>
                                        {item.name} ({item.dialCode})
                                    </option>
                                ))}
                            </select>

                            <input
                                name="phoneNumber"
                                type="tel"
                                value={formData.phoneNumber}
                                onChange={handleChange}
                                placeholder="e.g. 3001234567"
                                className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-800 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">
                        <div>
                            <label htmlFor="city" className="mb-2 block text-sm font-semibold text-slate-700">
                                City
                            </label>
                            <input
                                id="city"
                                name="city"
                                type="text"
                                value={formData.city}
                                onChange={handleChange}
                                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-800 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>


                    </div>

                    <div className="flex justify-end gap-3 pt-2">
                        <button
                            type="button"
                            className="rounded-xl border border-slate-300 bg-slate-100 px-5 py-3 font-semibold text-slate-800 transition hover:bg-slate-200"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700"
                        >
                            Save Changes
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UpdateProfilePage;
