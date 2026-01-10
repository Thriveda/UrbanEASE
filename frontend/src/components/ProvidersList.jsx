import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

function ServiceProviderDetail() {

  const url = import.meta.env.VITE_API_URL


  const { servicename } = useParams();
  const [providerList, setProviderList] = useState([])
  const [error, setError] = useState(null)
  const navigate = useNavigate();

  function getProviders(){
    async function fn(){
        const opt ={
          method: "GET",
          headers:{
            "Content-Type": "application/json",
            "Authorization": `Bearer ${Cookies.get("jwToken")}`,
            "Accept": "application/json"
          }
        }
        const response = await fetch(`${url}/serviceprovider/${servicename}`, opt)
        const jsonResponse = await response.json()
        jsonResponse
        if (response.ok){
            setProviderList(jsonResponse.list)
        }
        else {
          setProviderList([])
          setError(jsonResponse.err.message)
        }
    }
    fn()
  }
  useEffect(getProviders, [])
  

  function slotDetailBtn(providerId, category){
    navigate(`/serviceprovider/${category}/${providerId}`, {state:{error:error}})
  }
  

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-100">
      {/* Header */}
      <div className="bg-white shadow-sm max-w-screen mx-auto px-4 sm:px-6 lg:px-8">        
          <div className="flex justify-between items-center py-6">
            <button
              onClick={() => navigate(`/services`)}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200"
            >
              ← Back
            </button>
          </div>    
      </div>

      {/* Provider Details */}
      <div className="flex flex-col justify-center items-center  max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h3 className="text-3xl font-semibold text-blue-800 mb-12">{servicename}'s List</h3>
        {/* Provider Info */}
        {providerList.length !== 0 ? 
           (<div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-wrap justify-around">
              {providerList.map((each)=>{
                  return(
                      <div className="flex flex-col justify-center items-center gap-4 bg-white rounded-xl shadow-lg p-8 w-[300px] mb-4">
                          <h2 className="text-xl font-bold">{each.userId.userName}</h2>                        
                          <p className="font-semibold">Experience: <span className="font-bold">{each.experience} </span>years</p>
                          <p className="font-semibold">Price <span className="font-normal">(starting from)</span>: ₹<span className="font-bold">{each.price} </span></p>
                          <p className="font-semibold">Phone Number: <span className="font-bold">{each.userId.phoneNo} </span></p>
                          <button className="bg-cyan-600 text-white px-3 py-2 rounded-lg font-semibold shadow-lg hover:bg-cyan-700 transition-colors duration-200 w-full md:w-auto"
                          onClick={()=>slotDetailBtn(each._id, each.category)}>
                              Book Now
                          </button>                    
                      </div>
                  )
                })
              }
            </div>) :
          (error ==="jwt malformed"? 
              <div className="flex flex-col justify-center items-center">
                <p className="text-md font-semibold my-2">You are logged out. Please Login</p>
                <button className=" my-2 bg-blue-600 text-white px-5 py-2 rounded-lg font-semibold shadow hover:bg-blue-700 transition" onClick={()=>navigate("/login")}>Login</button>
              </div>:
              <p className="">No providers available</p>
          )
        } 
      </div>
    </div>

  );
}

export default ServiceProviderDetail;