import Cookies from 'js-cookie'
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RoleNavbar from './RoleNavbar'

function UnavailableSlots() {

    const url = import.meta.env.VITE_API_URL


    let providerData = null
    if (Cookies.get("provider")!=="" && Cookies.get("provider")!==undefined && Cookies.get("provider")!==null){
      providerData = JSON.parse(Cookies.get("provider"))
    }
    const userData = JSON.parse(Cookies.get("user"))


    const [selectedSlots, setSelectedSlots] = useState([]);
    const [selectedDate, setSelectedDate] = useState("");
    const [bookedslots, setBookedSlots] = useState([])
    const [reviews, setReviews] = useState([])
    const [unavailableButton, setUnavailableButton] = useState(false)
    const navigate = useNavigate()

    const handleSlotSelect = (slot) => {
      setSelectedSlots(prev=>
        prev.includes(slot)
      ? prev.filter((id) => id !== slot.id)
      : [...prev, slot]
      )
  };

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
            const response = await fetch(`${url}/slot/${providerData._id}?date=${selectedDate}`, opt)
            const jsonResponse = await response.json()
            console.log(jsonResponse)
            setBookedSlots(jsonResponse)
        }
        
      }
      fn()
    }
    // console.log(JSON.stringify(bookedslots, null, 2))
    useEffect(bookedSlots, [selectedDate, unavailableButton])

  async function handleUnavailableSlots(){
    const array = []
    for (let i of selectedSlots){
      array.push(
        {
        providerId:providerData._id,
        date: selectedDate,
        startTime: i.time,
        endTime: i.id >10 ?`${i.id+1}:00 PM` : `${i.id+1}:00 AM`,
        price: providerData.price
      }
      )
    }
    console.log(array)
    console.log(array.length)
    const opt ={
      method:"POST",
      headers:{
        "Content-Type": "application/json",
        "Authorization": `Bearer ${Cookies.get("jwToken")}`,
        Accept: "application/json"
      },
      body:JSON.stringify(array)
    }
    const response = await fetch(`${url}/providerbookings/unavailableSlots`, opt)
    const jsonResponse = await response.json()
    console.log(jsonResponse)
    if (jsonResponse.message === 'Processed all slots' && jsonResponse.successesCount >= 1 && jsonResponse.failuresCount === 0){
      navigate("/providers")
      setUnavailableButton(prev => !prev)
    }
  }

  function getReviews(){
    if (!providerData) return
    async function fn(){
      const opt = {
        method: "GET",
        headers:{
          "Content-Type" : "application/json",
          "Authorization": `Bearer ${Cookies.get("jwToken")}`,
          Accept : "application/json"
        }
      }
      const response = await fetch(`${url}/reviews/${providerData._id}`, opt)
      const jsonResponse = await response.json()
      console.log(jsonResponse)
      if (response.ok){
        setReviews(jsonResponse.reviews)
      }
    }
    fn()
  }
  useEffect(getReviews, [])

    // console.log(timeSlots)    
    // console.log(selectedSlots)
  return (
    <div className=''> 
    <RoleNavbar />
    {providerData !== null?
    <>
    <h1 className='font-bold text-3xl text-center text-blue-800 mt-8'>Slots and Reviews</h1>
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 my-8 mx-12">
        <div className="bg-white rounded-xl shadow-lg p-8">
            {providerData && <h1 className="text-2xl font-bold text-blue-800 mb-6">{userData.userName}</h1>}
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
                {providerData && <p className="font-semibold text-gray-800">{userData.email}</p>}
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
                {providerData && <p className="font-semibold text-gray-800">{userData.phoneNo}</p>}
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
              <h2 className="text-2xl font-bold text-blue-800 mb-6">Select slots in which your not available</h2>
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
                          : selectedSlots?.some((s) => s.id === slot.id)
                            ? "bg-cyan-600 text-white shadow-lg"
                            : "bg-blue-50 text-blue-800 hover:bg-blue-100 border border-blue-200"}`}
                    >
                      {slot.time}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={handleUnavailableSlots}
                disabled={!selectedSlots || !selectedDate}
                className={`w-full py-3 rounded-lg font-semibold transition-colors duration-200 ${selectedSlots && selectedDate 
                    ? 'bg-cyan-600 text-white shadow-lg hover:bg-cyan-700'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
              >
               Unavailable
              </button>
        </div>

        {/* Reviews Container */}
        <div className="bg-white rounded-xl shadow-lg p-8 lg:col-span-2 xl:col-span-1">
              <h2 className="text-2xl font-bold text-blue-800 mb-6">Reviews</h2>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {/* Sample Review Cards - Replace with actual data later */}
                {reviews.length > 0 ? reviews.map((r) => (
                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-l-4 border-cyan-500">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center">
                      <div className="bg-cyan-100 rounded-full p-2 mr-3">
                        <svg className="w-5 h-5 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800">{r?.userId?.userName}</p>
                        <p className="text-xs text-gray-500">2 days ago</p>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-gray-700">{r?.review}</p>
                </div>
          )) :
          <p className="text-gray-600">No reviews available.</p>
          }
              </div>
              
              <div className="mt-6 pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <span className="text-lg font-bold text-gray-800">Total Reviews</span>
                    <span className="text-md text-gray-600">: {reviews.length}</span>
                  </div>
                  
                </div>
              </div>
        </div>
    </div>
    </>: 
    <div className="flex flex-col justify-center items-center h-50">
        <div className="max-w-md mx-auto mt-6 p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl text-center font-bold mb-4">Create Provider</h2>
        </div>
    </div>
    }
    </div>
  )
}

export default UnavailableSlots
