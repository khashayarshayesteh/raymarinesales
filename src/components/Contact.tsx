import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        setSubmitted(true);
        form.reset();
      } else {
        alert('Submission failed. Please try again.');
      }
    } catch (error) {
      console.error(error);
      alert('Submission error. Please try again.');
    }
  };

  return (
    <section id="contact" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-white mb-6 text-center">
          Request Marine Service
        </h2>

        {submitted && (
          <div className="text-green-400 text-center mb-6">
            Your request has been sent successfully!
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          action="https://formspree.io/f/YOUR_FORM_ID" // Replace with your Formspree endpoint
          method="POST"
          className="bg-gray-800 rounded-2xl p-8 border border-gray-700 shadow-lg space-y-6"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Full Name"
              className="w-full px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-white focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="Email Address"
              className="w-full px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-white focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="Boat / Company Name (Optional)"
              className="w-full px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
            />
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone Number"
              className="w-full px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
            />
          </div>

          <select
            name="service"
            required
            value={formData.service}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-white focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select a Service</option>
            <option value="marine-electronics">Marine Electronics Installation</option>
            <option value="boat-cleaning">Boat Cleaning & Maintenance</option>
            <option value="docking">Docking & Mooring Support</option>
            <option value="marine-security">Marine Security Systems</option>
            <option value="consultation">General Marine Consultation</option>
          </select>

          <textarea
            name="message"
            required
            rows={4}
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us about your boat or service needs..."
            className="w-full px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-white resize-none focus:ring-2 focus:ring-blue-500"
          />

          {/* reCAPTCHA v2 */}
          <div className="g-recaptcha" data-sitekey="YOUR_SITE_KEY"></div>

          <button
            type="submit"
            className="w-full bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition flex items-center justify-center gap-2"
          >
            <Send className="h-5 w-5" />
            Submit Request
          </button>
        </form>
      </div>

      {/* Include Google reCAPTCHA script */}
      <script src="https://www.google.com/recaptcha/api.js" async defer></script>
    </section>
  );
};

export default Contact;
