import React, { useRef } from 'react';
import emailjs from '@emailjs/browser';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faBusinessTime } from '@fortawesome/free-solid-svg-icons';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { faCalendarAlt } from '@fortawesome/free-solid-svg-icons';
import { useState } from 'react';


const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const ContactForm = () => {
  const today = new Date();

  const isFutureDate = (date) => {
    const sameMonth = date.getMonth() === today.getMonth();
    const sameYear = date.getFullYear() === today.getFullYear();
    return sameYear && sameMonth && date.getDate() >= today.getDate();
  };

  const timeSlots = [
    '09:00 AM - 10:00 AM',
    '10:00 AM - 11:00 AM',
    '11:00 AM - 12:00 PM',
    '12:00 PM - 01:00 PM',
    '01:00 PM - 02:00 PM',
    '02:00 PM - 03:00 PM',
    '03:00 PM - 04:00 PM'
  ];

  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);



  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    const formEl = form.current;
    const name = formEl.user_name.value.trim();
    const email = formEl.user_email.value.trim();
    const message = formEl.message.value.trim();

    if (!name || !email || !message) {
      toast.error('Please fill in Name, Email, and Message before sending.');
      return;
    }

    emailjs
      .sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
      .then(() => {
        toast.success('Message sent successfully!');
        form.current.reset();
        setSelectedDate(null);
        setSelectedTime('');
      })
      .catch((error) => {
        toast.error('Failed to send message. Please try again.');
        console.error('EmailJS error:', error);
      });
  };

  return (
    <div className="flex flex-col items-center justify-center px-4 pt-[100px] pb-16 bg-[#f9fafb] mt-5">
      <ToastContainer position="top-right" autoClose={3000} />

      {/* Heading */}
      <div className="text-center mb-10 px-2">
        <h1 className="text-[#267860] text-3xl sm:text-4xl font-bold mb-2">Contact Us</h1>
        <p className="text-[#1462A7] text-base sm:text-lg max-w-xl mx-auto">
          Get in touch with us to learn more about our services and how we can help you.
        </p>
      </div>

      {/* Card Container */}
      <div className="flex flex-col md:flex-row w-full max-w-5xl bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Contact Info Panel */}
        <div className="bg-[#778899] text-white p-6 sm:p-8 w-full md:w-2/5 text-sm flex flex-col justify-between relative">
          <div>
            <h3 className="text-[#267860] text-2xl font-semibold mb-6 text-center">
              Contact Information
            </h3>
            <img src="/logo.png" alt="Logo" className="w-36 object-cover" />
            <p className="flex items-center gap-3 text-base mb-4 mt-2">
              <FontAwesomeIcon icon={faEnvelope} />
              services@quantum-axis.com
            </p>
            <div className="mt-6">
              <p className="flex items-center gap-3 font-semibold text-base">
                <FontAwesomeIcon icon={faBusinessTime} />
                Hours of Operation
              </p>
              <p className="pl-7 mt-1 text-[15px]">M – F: 8:00 am – 5:00 pm CST</p>
              {/* Client Meeting Request */}
              <div className="mt-8">
                <p className="cursor-pointer font-semibold text-base mb-2 flex items-center gap-2">
                  <button
                    onClick={() => setShowDatePicker((prev) => !prev)}
                    className="text-white cursor-pointer hover:text-[#f6eabe] transition"
                    type="button"
                  >
                    <FontAwesomeIcon icon={faCalendarAlt} className="ml-1" />
                  </button>
                  Client Meeting Request

                </p>

                {showDatePicker && (
                  <div className="mt-2 space-y-4">
                    {/* Date Picker */}
                    <DatePicker
                      selected={selectedDate}
                      onChange={(date) => setSelectedDate(date)}
                      filterDate={isFutureDate}
                      minDate={today}
                      dateFormat="MMMM d, yyyy"
                      placeholderText="Select a date"
                      className="w-full p-2 rounded text-black bg-white"
                      inline
                    />

                    {/* Time Slot Dropdown */}
                    <select
                      value={selectedTime}
                      onChange={(e) => setSelectedTime(e.target.value)}
                      className="w-full p-2 border rounded text-black bg-white"
                    >
                      <option value="">Select Time Slot (Optional)</option>
                      {timeSlots.map((slot, idx) => (
                        <option key={idx} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>

        {/* Form Section */}
        <div className="p-6 sm:p-8 w-full md:w-3/5 bg-white">
          <form ref={form} onSubmit={sendEmail} className="space-y-4">
            <div className="flex flex-col md:flex-row gap-4">
              <input
                type="text"
                name="user_name"
                placeholder="Full Name"
                required
                className="w-full md:w-1/2 p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#f6eabe]"
              />
              <input
                type="text"
                name="company"
                placeholder="Company Name"
                className="w-full md:w-1/2 p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#f6eabe]"
              />
            </div>
            <input
              type="email"
              name="user_email"
              placeholder="Email"
              required
              className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#f6eabe]"
            />
            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#f6eabe]"
            />
            <textarea
              name="message"
              placeholder="Message us?"
              required
              className="w-full p-3 border border-gray-300 rounded resize-y min-h-[120px] focus:outline-none focus:ring-2 focus:ring-[#f6eabe]"
            />
            <button
              type="submit"
              className="bg-white hover:bg-[#bdc0be] text-[#267860] font-semibold py-2 px-6 rounded transition-all duration-300"
            >
              Send →
            </button>
            <input type="hidden" name="meeting_date" value={selectedDate?.toLocaleDateString() || ''} />
            <input type="hidden" name="meeting_time" value={selectedTime || ''} />

            {/*Client Meeting Request
              Date: {{meeting_date}}
              Time: {{meeting_time}} */}
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
