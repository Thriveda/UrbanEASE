import Navbar from "./Navbar";
import { useState } from "react";



function HomePage({services}) {  

  const url = import.meta.env.VITE_API_URL;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  async function sendContactRequest(){
    try{
      const opt = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ name, email, message })
      };
      const response = await fetch(`${url}/api/contact`, opt);
      if (!response.ok) {
        throw new Error("Failed to send contact request");
      }
      alert("Request sent successfully!");
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      console.error("Error sending contact request:", error);
      alert("Failed to send request. Please try again later.");
    }
  }

  return (
    <div id="home" className="min-h-screen">
      {/* Header */}
      <Navbar />

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-4 md:px-16 py-16 bg-gradient-to-r from-blue-100 to-cyan-100">
        <div className="max-w-xl">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-800 mb-4">
            Book Trusted <span className="text-cyan-600">Home Services</span> Instantly
          </h1>
          <p className="text-lg text-gray-700 mb-6">
            Electricians, Carpenters, Plumbers, Car Washers & more. Reliable professionals at your doorstep, just a click away!
          </p>
          <div className="flex flex-row">
            <a href="#services"
              className="inline-block bg-cyan-600 text-white px-8 py-3 rounded-lg font-semibold shadow-lg hover:bg-cyan-700 transition m-3"
            >
              Explore Services
            </a>
          </div>
        </div>
        <img
          src="https://i.pinimg.com/736x/40/d2/8a/40d28a32e2b19b96e51c00ea3539681e.jpg"
          alt="Home Services"
          className="w-full md:w-1/2 rounded-2xl shadow-lg mt-10 md:mt-0"
        />
      </section>
      

      {/* About Company Section */}
      <section id="about" className="py-16 px-4 md:px-16 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-blue-700 mb-4 text-center">About Us</h2>
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
              <img
                src="https://i.pinimg.com/736x/4f/6e/0d/4f6e0dd7f081779850219b5d20f7c298.jpg"
                alt="About UrbanEASE"
                className="w-full rounded-2xl shadow-2xl"
              />
            </div>
            <div className="flex-1">
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                UrbanEASE is your trusted partner for all home service needs. Founded with a vision to simplify 
                urban living, we connect homeowners with skilled and verified professionals across multiple service categories.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                We understand that maintaining a home requires reliable help, and finding trustworthy service providers 
                can be challenging. That's why we've built a platform that brings quality, convenience, and peace of mind 
                together in one place.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                With thousands of satisfied customers and a growing network of expert professionals, UrbanEASE is 
                revolutionizing the home services industry. Our commitment to excellence, transparent pricing, and 
                customer satisfaction sets us apart.
              </p>
              <div className="flex gap-4">
                <div className="bg-blue-50 rounded-lg p-4 flex-1 text-center border-l-4 border-blue-600">
                  <h3 className="text-2xl font-bold text-blue-800">10,000+</h3>
                  <p className="text-gray-600">Happy Customers</p>
                </div>
                <div className="bg-cyan-50 rounded-lg p-4 flex-1 text-center border-l-4 border-cyan-600">
                  <h3 className="text-2xl font-bold text-cyan-800">500+</h3>
                  <p className="text-gray-600">Verified Professionals</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Services Section */}
      <section id="services" className="py-16 px-4 md:px-16 bg-gradient-to-r from-cyan-50 to-blue-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">Our Services</h2>
          <p className="text-center text-gray-700 text-lg mb-10 max-w-3xl mx-auto leading-relaxed">
            At UrbanEASE, we offer a comprehensive range of professional home services designed to make your life easier. 
            From essential repairs to routine maintenance, our network of verified experts is ready to serve you. 
            Whether you need an electrician for urgent fixes, a plumber for leak repairs, or specialized services like 
            AC repair and pest control, we've got you covered. Browse through our services below and book the one you need 
            with just a few clicks. Quality service, trusted professionals, and complete convenience - all in one place.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {services.map((service) => (
              <div
                key={service} 
                className="bg-white rounded-lg shadow-md p-4 flex items-center justify-center hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer border border-gray-200 hover:border-blue-400"
              >
                <h3 className="text-sm md:text-base font-semibold text-blue-800 text-center">{service}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why to Choose*/}
      <section className="py-16 px-4 md:px-16 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-blue-700 mb-4">Why Choose UrbanEASE?</h2>
          <p className="text-gray-700 text-lg mb-6">
            We connect you with verified and experienced professionals for all your home service needs. Enjoy hassle-free booking, transparent pricing, and top-notch service quality.
          </p>
          <div className="flex flex-col md:flex-row gap-8 justify-center mt-8">
            <div className="flex-1 bg-blue-50 rounded-lg p-6 shadow">
              <h3 className="font-semibold text-blue-800 mb-2">Verified Experts</h3>
              <p className="text-gray-600">All our professionals are background-checked and highly rated.</p>
            </div>
            <div className="flex-1 bg-blue-50 rounded-lg p-6 shadow">
              <h3 className="font-semibold text-blue-800 mb-2">Easy Booking</h3>
              <p className="text-gray-600">Book your service in just a few clicks, anytime, anywhere.</p>
            </div>
            <div className="flex-1 bg-blue-50 rounded-lg p-6 shadow">
              <h3 className="font-semibold text-blue-800 mb-2">Customer Support</h3>
              <p className="text-gray-600">Our team is here to help you 24/7 with any queries or issues.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-4 md:px-16 bg-gradient-to-r from-cyan-100 to-blue-100">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-blue-700 mb-4">Contact Us</h2>
          <p className="text-gray-700 mb-6">
            Have questions or need help? Reach out to us and we'll get back to you as soon as possible.
          </p>
          <form className="space-y-4">
            <input
              onChange={(e) => setName(e.target.value)}
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-2 border rounded-lg appearance-none outline-none focus:border-0 focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
            <input
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-2 border rounded-lg appearance-none outline-none focus:border-0 focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
            <textarea
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Your Message"
              className="w-full px-4 py-2 border rounded-lg appearance-none outline-none focus:border-0 focus:outline-none focus:ring-2 focus:ring-blue-400"
              rows={4}
              required
            />
            <button 
              onClick={sendContactRequest}
              type="button"
              className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

     

      {/* Footer */}
      <footer className=" py-12 shadow-[0_0_20px_rgba(0,0,0,0.03)]">
        <div className="max-w-6xl mx-auto px-4 md:px-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Company Info */}
            <div>
              <h3 className="text-2xl font-bold mb-4 text-blue-700 ">UrbanEASE</h3>
              <p className="text-sm leading-relaxed">
                Your trusted partner for all home services. Quality professionals, reliable service, complete satisfaction.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-blue-700 ">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#services" className="font-semibold transition">Services</a></li>
                <li><a href="#about" className="font-semibold transition">About Us</a></li>
                <li><a href="#contact" className="font-semibold transition">Contact</a></li>
                <li><a href="#" className="font-semibold transition">Careers</a></li>
                <li><a href="#" className="font-semibold transition">Privacy Policy</a></li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-blue-700">Popular Services</h4>
              <ul className="space-y-2 text-sm">
                <li className="font-semibold">Electrician</li>
                <li className="font-semibold">Plumber</li>
                <li className="font-semibold">AC Repair</li>
                <li className="font-semibold">Painting</li>
                <li className="font-semibold">House Cleaning</li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-blue-700">Contact Info</h4>
              <ul className="space-y-3 text-sm">
                <li className="">
                  <span className="font-semibold">Address:</span><br />
                  123 MG Road, Koramangala,<br />
                  Bangalore, Karnataka 560095
                </li>
                <li className="">
                  <span className="font-semibold">Phone:</span><br />
                  +91 98765 43210
                </li>
                <li className="">
                  <span className="font-semibold">Email:</span><br />
                  support@urbanease.com
                </li>
              </ul>
            </div>
          </div>

          {/* Social Media & Copyright */}
          <div className="border-t border-blue-700 pt-6">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="font-bold text-sm mb-4 md:mb-0">
                &copy; {new Date().getFullYear()} UrbanEASE. All rights reserved.
              </p>
              <div className="flex gap-4">
                <a href="#" className="hover:text-blue-700 transition">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="#" className="hover:text-blue-700 transition">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </a>
                <a href="#" className="hover:text-blue-700 transition">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"/>
                  </svg>
                </a>
                <a href="#" className=" hover:text-blue-700 transition">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default HomePage