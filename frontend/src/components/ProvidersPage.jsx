import Cookies from "js-cookie";
import { useEffect, useState } from "react";
import RoleNavbar from "./RoleNavbar";



const ProvidersPage = () => {

    const url = import.meta.env.VITE_API_URL


    const [providerBookings, setProviderBookings] = useState([]);
    const [boolean, setBoolean] = useState(false);
    let providerId = null
    if (Cookies.get("provider") !== "" && Cookies.get("provider") !== null && Cookies.get("provider") !== undefined){
        const provider = JSON.parse(Cookies.get("provider"))
        providerId = provider._id
    }

    function getProviderBookings() {
        if (providerId == null) return;
        async function fetchBookings() {
            const token = Cookies.get("jwToken");
            const opt = {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`,
                    Accept: "application/json",
                }
            }
            const response = await fetch(`${url}/providerbookings/${providerId}`, opt);
            const data = await response.json();
            if (response.ok){
                setProviderBookings(data.bookings);
                if (data.bookings.slotId){
                    localStorage.setItem("timeSlot", data.bookings.slotId.startTime)
                }
            }
        }
        fetchBookings();
    }
    useEffect(getProviderBookings, [providerId, boolean]);

    async function handleStatusAccept(bookingId, slotId){
        const token = Cookies.get("jwToken")
        const opt = {
            method:"PUT",
            headers:{
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
                Accept: "application/json"
            }
        }
        const response = await fetch(`${url}/slot/confirm/${slotId}/${bookingId}`, opt)
        const jsonResponse = await response.json()
        jsonResponse
        setBoolean(!boolean)
    }

     async function handleStatusReject(bookingId, slotId){
        const token = Cookies.get("jwToken")
        const opt = {
            method:"PUT",
            headers:{
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
                Accept: "application/json"
            }
        }
        const response = await fetch(`${url}/slot/cancel/${slotId}/${bookingId}`, opt)
        const jsonResponse = await response.json()
        jsonResponse
        setBoolean(!boolean)
    }
    const timeSlot = localStorage.getItem("timeSlot")

    return (
        <>
        <RoleNavbar />
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-100">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <h2 className="text-3xl font-bold text-blue-800 text-center mb-8">Booking Requests</h2>
                
                {providerId != null && providerBookings?.length > 0 ? (
                    <div className="space-y-6">
                        {providerBookings.map((booking) => (
                            <div 
                                key={booking._id} 
                                className={`bg-white rounded-xl shadow-lg p-6 border-l-4 transition-all duration-200 hover:shadow-xl ${
                                    booking.status === "pending" ? "border-yellow-500" : 
                                    booking.status === "confirmed" ? "border-green-500" : 
                                    "border-red-500"
                                }`}
                            >
                                {/* Customer Name Header */}
                                <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
                                    <div className="flex items-center">
                                        <div className="bg-blue-100 rounded-full p-3 mr-3">
                                            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500">Customer</p>
                                            <h3 className="text-xl font-bold text-gray-800">{booking?.userId?.userName}</h3>
                                        </div>
                                    </div>
                                    <div className={`px-4 py-2 rounded-full text-sm font-semibold ${
                                        booking.status === "pending" ? "bg-yellow-100 text-yellow-800" : 
                                        booking.status === "confirmed" ? "bg-green-100 text-green-800" : 
                                        "bg-red-100 text-red-800"
                                    }`}>
                                        {booking.status === "cancelled" ? "Rejected" : booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                                    </div>
                                </div>

                                {/* Details Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                                    {/* Provider Name */}
                                    <div className="flex items-start">
                                        <div className="bg-green-50 rounded-lg p-2.5 mr-3">
                                            <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 mb-1">Provider Name</p>
                                            <p className="text-sm font-semibold text-gray-800">{booking?.providerId?.userId?.userName}</p>
                                        </div>
                                    </div>

                                    {/* Email */}
                                    <div className="flex items-start">
                                        <div className="bg-blue-50 rounded-lg p-2.5 mr-3">
                                            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 mb-1">Email Address</p>
                                            <p className="text-sm font-semibold text-gray-800 break-all">{booking?.userId?.email}</p>
                                        </div>
                                    </div>

                                    {/* Phone */}
                                    <div className="flex items-start">
                                        <div className="bg-cyan-50 rounded-lg p-2.5 mr-3">
                                            <svg className="w-5 h-5 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 mb-1">Phone Number</p>
                                            <p className="text-sm font-semibold text-gray-800">{booking?.userId?.phoneNo}</p>
                                        </div>
                                    </div>

                                    {/* Category */}
                                    <div className="flex items-start">
                                        <div className="bg-purple-50 rounded-lg p-2.5 mr-3">
                                            <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 mb-1">Service Category</p>
                                            <p className="text-sm font-semibold text-gray-800">{booking?.providerId?.category}</p>
                                        </div>
                                    </div>

                                    {/* Date */}
                                    <div className="flex items-start">
                                        <div className="bg-indigo-50 rounded-lg p-2.5 mr-3">
                                            <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 mb-1">Booking Date</p>
                                            <p className="text-sm font-semibold text-gray-800">{booking?.date}</p>
                                        </div>
                                    </div>

                                    {/* Time */}
                                    <div className="flex items-start">
                                        <div className="bg-teal-50 rounded-lg p-2.5 mr-3">
                                            <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 mb-1">Time Slot</p>
                                            <p className="text-sm font-semibold text-gray-800">{booking?.slotId?.startTime || timeSlot || "cancelled"}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Action Buttons - Only show for pending status */}
                                {booking.status === "pending" && (
                                    <div className="flex items-center justify-center gap-4 pt-4 border-t border-gray-200">
                                        <button 
                                            onClick={() => handleStatusReject(booking._id, booking?.slotId._id)}
                                            className="flex items-center px-6 py-2.5 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
                                        >
                                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                            Reject
                                        </button>
                                        <button 
                                            onClick={() => handleStatusAccept(booking._id, booking?.slotId._id)}
                                            className="flex items-center px-6 py-2.5 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
                                        >
                                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                            Accept
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col justify-center items-center">
                        <div className="max-w-md mx-auto p-8 bg-white rounded-xl shadow-lg text-center">
                            <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                            </div>
                            <h2 className="text-2xl font-bold text-gray-800 mb-2">No Bookings Found</h2>
                            <p className="text-gray-600">There are no booking requests at the moment.</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
        </>
    )
}

export default ProvidersPage;