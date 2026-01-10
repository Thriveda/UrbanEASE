import { useNavigate } from "react-router-dom";
import RoleNavbar from "./RoleNavbar";

const services = [
  {
    name: "Electrician",
    description: "Expert electrical repairs, installations, and maintenance.",
    icon: (
      <svg className="w-10 h-10 text-yellow-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    name: "Carpenter",
    description: "Custom woodwork, furniture repair, and installations.",
    icon: (
      <svg className="w-10 h-10 text-amber-700" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 21v-2a4 4 0 014-4h10a4 4 0 014 4v2M16 3.13a4 4 0 010 7.75M8 3.13a4 4 0 000 7.75" />
      </svg>
    ),
  },
  {
    name: "Plumber",
    description: "Leak repairs, pipe installations, and bathroom fittings.",
    icon: (
      <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2a4 4 0 014-4h2a4 4 0 014 4v2M7 7V5a4 4 0 014-4h2a4 4 0 014 4v2" />
      </svg>
    ),
  },
  {
    name: "Car Washer",
    description: "Professional car cleaning and detailing at your doorstep.",
    icon: (
      <svg className="w-10 h-10 text-cyan-500" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 17v-2a4 4 0 014-4h8a4 4 0 014 4v2M9 7V5a4 4 0 014-4h2a4 4 0 014 4v2" />
      </svg>
    ),
  },
  {
    name: "AC Repair",
    description: "Air conditioner servicing, repairs, and installation.",
    icon: (
      <svg className="w-10 h-10 text-sky-600" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v3m0 12v3m9-9h-3M6 12H3m15.364 6.364l-2.121-2.121M8.757 8.757L6.636 6.636m12.728 0l-2.121 2.121M8.757 15.243l-2.121 2.121" />
      </svg>
    ),
  },
  {
    name: "Lift Repair",
    description: "Elevator maintenance, troubleshooting, and emergency repairs.",
    icon: (
      <svg className="w-10 h-10 text-gray-700" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h8M8 12h8m-8 5h8M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z" />
      </svg>
    ),
  },
  {
    name: "Painting",
    description: "Professional interior and exterior painting services.",
    icon: (
      <svg className="w-10 h-10 text-purple-500" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
      </svg>
    ),
  },
  {
    name: "Fridge Repair",
    description: "Refrigerator repair, maintenance, and gas refilling.",
    icon: (
      <svg className="w-10 h-10 text-indigo-600" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2zm0 8h14M9 6v5m0 2v5" />
      </svg>
    ),
  },
  {
    name: "TV Repair",
    description: "Television repair, screen replacement, and installations.",
    icon: (
      <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    name: "Washing Machine",
    description: "Washing machine repair, installation, and maintenance.",
    icon: (
      <svg className="w-10 h-10 text-teal-600" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2zm7 15a5 5 0 100-10 5 5 0 000 10zm-5-13h2m2 0h2" />
      </svg>
    ),
  },
  {
    name: "Pest Control",
    description: "Effective pest elimination and prevention services.",
    icon: (
      <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6m15 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    name: "House Cleaning",
    description: "Professional deep cleaning and regular housekeeping.",
    icon: (
      <svg className="w-10 h-10 text-pink-500" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
];

function Services() {

  const navigate = useNavigate()
  
  function serviceBtn(category){
    navigate(`/${category}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50">
      <RoleNavbar />
      <section id="services" className="py-16 px-4 md:px-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-blue-700 mb-4">Our Services</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            We provide professional home services at your doorstep. Choose from our wide range of services 
            and book trusted service providers with just a few clicks.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div
              key={service.name} 
              className="bg-white rounded-3xl shadow-lg p-6 flex flex-col items-center hover:scale-105 hover:shadow-2xl transition-all duration-300 group border border-gray-100"
            >
              <div className="mb-4 transform group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-lg font-bold text-blue-800 mb-2 group-hover:text-cyan-600 transition-colors text-center">
                {service.name}
              </h3>
              <p className="text-gray-600 text-center text-sm leading-relaxed">
                {service.description}
              </p>
              <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm font-medium cursor-pointer"
              onClick={()=>serviceBtn(service.name)}
              >
                View
              </button>
            </div>
          ))}
        </div>
        </div>
      </section>
    </div>
  )
}

export default Services
