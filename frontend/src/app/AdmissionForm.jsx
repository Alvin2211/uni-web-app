import React from 'react';
import axios from 'axios';

const AdmissionForm = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form); // ✅ Correct usage

        try {
            await axios.post('http://localhost:5000/api/admission', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            alert('Admission form submitted!');
            onClose();
        } catch (error) {
            console.error('Submission error:', error);
            alert('Something went wrong.');
        }
    };






    return (
        <div className="  fixed inset-0 z-1000  bg-opacity-60 flex justify-center items-center p-4 overflow-y-auto ">
            <div className="bg-white w-full max-w-2xl rounded-lg shadow-2xl p-8 max-h-[90vh] overflow-y-auto relative flex flex-col items-center">
                <br />
                <button
                    onClick={onClose}
                    className="absolute top-3 right-4 text-xl font-bold text-gray-500 hover:text-red-500"
                >
                    &times;
                </button>

                <h2 className="text-2xl font-semibold text-center mb-6 pt-2">College Admission Form</h2>

                <form onSubmit={handleSubmit} className="space-y-4 ">
                    <div className="flex gap-4">
                        <input name="firstName" placeholder="First Name" required className=" input" />
                        <input name="lastName" placeholder="Last Name" required className=" input" />
                    </div>

                    <input name="course" placeholder="Course / Program" required className="input" />
                    <input name="year" placeholder="Academic Year (e.g., 2025–2026)" required className="input" />
                    <input name="dob" type="date" required className="input" />

                    <div className="flex gap-4">
                        <input name="parentFirst" placeholder="Parent First Name" required className=" input" />
                        <input name="parentLast" placeholder="Parent Last Name" required className=" input" />
                    </div>

                    <input name="address1" placeholder="Street Address" required className="input" />
                    <input name="address2" placeholder="Street Address Line 2" className="input" />

                    <div className="flex gap-4">
                        <input name="city" placeholder="City" required className=" input" />
                        <input name="state" placeholder="State" required className=" input" />
                    </div>

                    <div className="flex gap-4">
                        <input name="zip" placeholder="ZIP Code" required className=" input" />
                        <input name="country" placeholder="Country" required className=" input" />
                    </div>

                    <input name="phone" type="tel" placeholder="Phone Number" required className="input" />
                    <input name="email" type="email" placeholder="Email" required className="input" />
                    <div>
                        <input
                            type="file"
                            name="photo"
                            accept="image/*"
                            required
                            className="input"
                            
                        />

                    </div>
                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-2 px-4 rounded-md mt-4 hover:bg-blue-700 transition mb-5">
                        Submit
                    </button>
                    <br />
                </form>
            </div>
        </div>
    );
}


export default AdmissionForm;