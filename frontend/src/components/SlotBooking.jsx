import { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import Cookies from "js-cookie";

function ServiceProviderBooking() {

  const url = import.meta.env.VITE_API_URL


  const {category, id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const error = location.state?.error || null;
  
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [providerData, setProviderData] = useState(null);
  const [bookedslots, setBookedSlots] = useState([])
  const [repairDescription, setRepairDescription] = useState("");
  const [userAddress, setUserAddress] = useState("");
  const [reviews, setReviews] = useState([])
  const [newReview, setNewReview] = useState("");
  const [refreshReviews, setRefreshReviews] = useState(false);

 
  
  

  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 9; hour <= 18; hour++) {
      const time = hour >= 12 ?  `${hour}:00 PM` : 
                   `${hour}:00 AM`;
      slots.push({
        id: hour,
        time: time,
        
      });
    }
    return slots;
  };
  const timeSlots = generateTimeSlots();

  const handleSlotSelect = (slot) => {
      setSelectedSlot(slot);
  };

  const providerId = providerData?._id

  function getReviews(){
    async function fn(){
      const opt = {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization" : `Bearer ${Cookies.get("jwToken")}`,
          Accept : "application/json"
        }
      }
      const response = await fetch(`${url}/reviews/${providerId}`, opt)
      const jsonResponse = await response.json()
      jsonResponse
      if (response.ok){
        setReviews(jsonResponse.reviews)
      }
      }
    fn()
  }

  useEffect(getReviews, [providerId, newReview, refreshReviews])

  async function handleSubmitReview(){
    const user = JSON.parse(Cookies.get("user"))
    const userId = user._id
    const opt = {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization" : `Bearer ${Cookies.get("jwToken")}`,
        Accept : "application/json"
      }, 
      body: JSON.stringify({newReview, userId, providerId})
    }
    const response = await fetch(`${url}/reviews/createreview`, opt)
    const jsonResponse = await response.json()
    if(response.ok){
      setRefreshReviews(!refreshReviews)
    }
    jsonResponse
    setNewReview("")
  }

  async function handleDeleteReview(reviewId, providerId){
    if (!providerId){
      return
    }
    const opt = {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        "Authorization" : `Bearer ${Cookies.get("jwToken")}`,
        Accept : "application/json"
      }
    }
    const response = await fetch(`${url}/reviews/${providerId}/${reviewId}`, opt)
    const jsonResponse = await response.json() 
    jsonResponse 
    if(response.ok){
      setRefreshReviews(!refreshReviews)
    }
  }



  function getDetails(){
    async function fn(){
      const response = await fetch(`${url}/serviceprovider/${category}/${id}`)
      const jsonResponse = await response.json()
      console.log(jsonResponse)
      if(response.ok){
        setProviderData(jsonResponse.provider)
      }
    }
    fn()
  }
  useEffect(getDetails, [])


  function bookedSlots(){
    async function fn(){
      if(providerData){
          const opt = {
            method: "GET",
            headers:{
              "Content-Type" : "application/json",
              "Authorization": `Bearer ${Cookies.get("jwToken")}`,
              Accept : "application/json"
            },
          }
          const response = await fetch(`${url}/slot/${providerId}?date=${selectedDate}`, opt)
          const jsonResponse = await response.json()
          console.log(jsonResponse)
          setBookedSlots(jsonResponse)
      }
      
    }
    fn()
  }
  useEffect(bookedSlots, [providerData, providerId, selectedDate])


  async function handleBookSlot () {
    if (selectedSlot && selectedDate) {      
      const slotDetails = {
        providerId:`${id}`,
        date: selectedDate,
        startTime: selectedSlot.time,
        endTime: selectedSlot.id >10 ?`${selectedSlot.id+1}:00 PM` : `${selectedSlot.id+1}:00 AM`,
        price: providerData.price
      }

      const opt = {
        method: "POST",
        headers:{
          "Content-Type" : "application/json",
          "Authorization": `Bearer ${Cookies.get("jwToken")}`,
          Accept : "application/json"
        }, 
        body: JSON.stringify(slotDetails)
      }
      const response = await fetch(`${url}/provider/createslot`, opt)
      const jsonResponse = await response.json()
      jsonResponse
      navigate(`/serviceprovider/${category}/${id}/confirmslot`, {state: {providerData:providerData, slotDetail:jsonResponse, error:error, repairDescription:repairDescription, userAddress:userAddress} })

    }
  };

  



  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-100">
      <div className="bg-white shadow-sm max-w-screen mx-auto px-4 sm:px-6 lg:px-8">        
          <div className="flex justify-between items-center py-6">
            <button
              onClick={() => navigate(`/${category}`)}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200"
            >
              ← Back
            </button>
          </div>    
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error ? (error ==="jwt malformed"? 
              <div className="flex flex-col justify-center items-center">
                <p className="text-md font-semibold my-2">You are logged out. Please Login</p>
                <button className=" my-2 bg-blue-600 text-white px-5 py-2 rounded-lg font-semibold shadow hover:bg-blue-700 transition" onClick={()=>navigate("/login")}>Login</button>
              </div>:
              <p className="">No providers available</p>
          ):(
          <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 my-8">
            <div className="bg-white rounded-xl shadow-lg p-8">
              {providerData && <h1 className="text-3xl font-bold text-blue-800 mb-6">Book with {providerData.userId.userName}</h1>}
              <div className="space-y-4 mb-6">
                <div className="flex items-center">
                  <div className="bg-cyan-100 rounded-full p-2 mr-3">
                    <svg className="w-5 h-5 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Experience</p>
                    {providerData && <p className="font-semibold text-gray-800">{providerData.experience} years</p>}
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="bg-blue-100 rounded-full p-2 mr-3">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    {providerData && <p className="font-semibold text-gray-800">{providerData.userId.email}</p>}
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="bg-cyan-100 rounded-full p-2 mr-3">
                    <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-cyan-600">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Phone Number</p>
                    {providerData && <p className="font-semibold text-gray-800">{providerData.userId.phoneNo}</p>}
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="bg-blue-100 rounded-full p-2 mr-3">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Price (starting from)</p>
                    {providerData && <p className="font-semibold text-gray-800">{providerData.price}</p>}
                  </div>
                </div>
                
                <div className="mt-8 font-semibold">
                  <label htmlFor="booking-date" className="block text-lg font-bold text-blue-800 mb-2">
                    Select Date
                  </label>
                  <input
                    type="date"
                    id="booking-date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-3 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                    required />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-blue-800 mb-6">Service Details</h2>
              <div className="space-y-6">
                {/* Repair Description */}
                <div>
                  <label htmlFor="repair-description" className="block text-lg font-semibold text-gray-700 mb-2">
                    Describe Your Repair Need
                  </label>
                  <textarea
                    id="repair-description"
                    value={repairDescription}
                    onChange={(e) => setRepairDescription(e.target.value)}
                    rows={5}
                    placeholder="Please describe the issue or service you need in detail..."
                    className="w-full px-4 py-3 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent resize-none" />
                </div>

                {/* User Address */}
                <div>
                  <label htmlFor="user-address" className="block text-lg font-semibold text-gray-700 mb-2">
                    Service Address
                  </label>
                  <textarea
                    id="user-address"
                    value={userAddress}
                    onChange={(e) => setUserAddress(e.target.value)}
                    rows={4}
                    placeholder="Enter your complete address where the service is needed..."
                    className="w-full px-4 py-3 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent resize-none" />
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 my-8">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-blue-800 mb-6">Available Time Slots</h2>
              <div className="grid grid-cols-2 gap-3 mb-6">
                {timeSlots.map((slot) => {
                  const isBooked = bookedslots.some(
                    (booked) => booked.startTime === slot.time
                  );

                  return (
                    <button
                      key={slot.id}
                      onClick={() => handleSlotSelect(slot)}
                      disabled={isBooked}
                      className={`p-3 rounded-lg font-semibold transition-colors duration-200 ${isBooked && selectedDate
                          ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                          : selectedSlot?.id === slot.id
                            ? "bg-cyan-600 text-white shadow-lg"
                            : "bg-blue-50 text-blue-800 hover:bg-blue-100 border border-blue-200"}`}
                    >
                      {slot.time}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={handleBookSlot}
                disabled={!selectedSlot || !selectedDate || !userAddress || !repairDescription}
                className={`w-full py-3 rounded-lg font-semibold transition-colors duration-200 ${selectedSlot && selectedDate && userAddress && repairDescription
                    ? 'bg-cyan-600 text-white shadow-lg hover:bg-cyan-700'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
              >
                Book Slot
              </button>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-blue-800 mb-4">Reviews & Ratings</h2>

              {/* Add Review */}
              <div className="mb-6">
                <label htmlFor="new-review" className="block text-lg font-semibold text-gray-700 mb-2">
                  Write a Review
                </label>
                <div className="space-y-3">
                  <textarea
                    id="new-review"
                    value={newReview}
                    onChange={(e) => setNewReview(e.target.value)}
                    rows={3}
                    placeholder="Share your experience with this service provider..."
                    className="w-full px-4 py-1 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent resize-none" />
                  <button
                    onClick={handleSubmitReview}
                    className="w-full bg-cyan-600 text-white py-1.5 rounded-lg font-semibold hover:bg-cyan-700 transition-colors duration-200"
                  >
                    Submit Review
                  </button>
                </div>
              </div>

              {/* Display Reviews */}
              <div className="space-y-4 max-h-50 overflow-y-auto">
                <h3 className="text-lg font-semibold text-gray-700 mb-3">Customer Reviews</h3>
                {reviews.length > 0 ? (
                  reviews.map((r, index) => (
                    <div key={index} className="flex flex-row justify-between bg-blue-50 rounded-lg p-4 border border-blue-100">
                      <div key={index} className="">
                        <p className="text-gray-800 mb-2">{r.userId.userName}</p>
                        <p className="text-sm text-gray-600">{r.review}</p>
                      </div>
                      <button onClick={()=>handleDeleteReview(r._id, providerId)} className="text-red-500 hover:text-red-700">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-4">
                          <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                        </svg>
                      </button>
                  </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-center py-4">No reviews yet. Be the first to review!</p>
                )}
              </div>
            </div>
          </div>
          </>)}
      </div>
    </div>
  );
}

export default ServiceProviderBooking;