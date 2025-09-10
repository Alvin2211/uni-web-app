'use client';
import React, { useState } from 'react';
import axios from 'axios';

const UploadPage = () => {
  const [form, setForm] = useState({
    rollNo: '',
    dob: '',
    semester: '',
    name: '',
    program: '',
    result: [{ code: '', name: '', credits: '', grade: '', points: '' }],
    totalCredits: '',
    earnedCredits: '',
    sgpa: '',
    cgpa: '',
    overallResult: '',
  });

  const [message, setMessage] = useState('');

  const handleChange = (e, idx = null) => {
    const { name, value } = e.target;
    console.log(e.target);
    if (name.startsWith('result') && idx !== null) {
      const updated = [...form.result];
      const key = name.split('.')[1];
      updated[idx][key] = value;
      setForm({ ...form, result: updated });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const addSubject = () => {
    setForm({
      ...form,
      result: [...form.result, { code: '', name: '', credits: '', grade: '', points: '' }],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/result', form);
      setMessage(res.data.msg);
    } catch (err) {
      setMessage(err.response?.data?.msg || 'Something went wrong');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-300 flex justify-center items-center p-6">
      <div className="w-full max-w-4xl bg-white/70 backdrop-blur-md rounded-3xl shadow-2xl p-8">
        <h2 className="text-3xl font-bold text-center text-blue-900 mb-6">📘 Upload Student Result</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Student Info */}
          <div className="grid md:grid-cols-2 gap-4">
            {['rollNo', 'dob', 'semester', 'name', 'program'].map((field) => (
              <input
                key={field}
                name={field}
                type={field === 'dob' ? 'date' : 'text'}
                value={form[field]}
                onChange={handleChange}
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                className="p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:outline-none w-[90%]"
              />
            ))}
          </div>

          {/* Subjects */}
          <div>
            <h3 className="text-lg font-semibold text-blue-800 mb-2">📚 Subjects</h3>
            {form.result.map((subj, idx) => (
              <div key={idx} className="grid grid-cols-5 gap-2 mb-3">
                {['code', 'name', 'credits', 'grade', 'points'].map((key) => (
                  <input
                    key={key}
                    name={`result.${key}`}
                    value={subj[key]}
                    onChange={(e) => handleChange(e, idx)}
                    placeholder={key.toUpperCase()}
                    className="p-2 border border-gray-300 rounded focus:ring-1 focus:ring-blue-300"
                  />
                ))}
              </div>
            ))}
            <button
              type="button"
              onClick={addSubject}
              className="text-sm text-blue-600 hover:underline mt-1"
            >
              ➕ Add Subject
            </button>
          </div>

          {/* Academic Summary */}
          <div className="grid md:grid-cols-2 gap-4">
            {['totalCredits', 'earnedCredits', 'sgpa', 'cgpa', 'overallResult'].map((field) => (
              <input
                key={field}
                name={field}
                type="text"
                value={form[field]}
                onChange={handleChange}
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                className="p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:outline-none"
              />
            ))}
          </div>

          {/* Submit */}
          <div className="text-center">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl shadow-md text-lg transition-all"
            >
              🚀 Submit Result
            </button>
            {message && <p className="mt-4 text-green-700 font-medium">{message}</p>}
          </div>
        </form>
      </div>
    </div>
  );
};

export default UploadPage;
