import { useNavigate } from "react-router-dom";
import './App.css'
import UmiFoodsLogo from '../images/UmiFoodsLogo.png';
import Step1 from '../images/Step1.png'
import Step2 from '../images/Step2.png'
import Step3 from '../images/Step3.png'
import qr from '../images/qr.png'

function App() {
const navigate = useNavigate();

  return (
    <>
    <div className="flex flex-col items-center justify-center min-h-screen bg-white p-6">
      {/* Logo Section */}
      <div className="flex items-center gap-2 mb-4">
        <img src={UmiFoodsLogo} alt="UMIFOODS Logo" className="w-80 mx-auto mt-2" />
      </div>

      {/* Welcome Section */}
      <h2 className="text-5xl font-bold text-[#f68712]">Welcome to</h2>
      <h2 className="text-5xl font-bold text-gray-800 text-center">
        Digital Panipuri
      </h2>
      <h2 className="text-5xl font-bold text-gray-800 text-center">
        Vending
      </h2>
      <p className="mt-2 text-gray-600 text-lg">3 Easy Steps</p>

      {/* Steps Section */}
      <div className="flex items-center justify-center gap-6 mt-6">
        {/* Step 1 */}
        <div className="flex flex-col items-center">
          <img src={Step1} alt="Select Quantity" className="h-16" />
          <p className="mt-2 text-gray-700 font-medium">Select Quantity</p>
        </div>

        <span className="text-2xl font-bold text-gray-600">&gt;</span>

        {/* Step 2 */}
        <div className="flex flex-col items-center">
          <img src={Step2} alt="Pay" className="h-16" />
          <p className="mt-2 text-gray-700 font-medium">Pay</p>
        </div>

        <span className="text-2xl font-bold text-gray-600">&gt;</span>

        {/* Step 3 */}
        <div className="flex flex-col items-center">
          <img src={Step3} alt="Enjoy" className="h-16" />
          <p className="mt-2 text-gray-700 font-medium">Enjoy</p>
        </div>
      </div>

      {/* Place Order Button */}
      <button
  onClick={() => navigate('/order')}   // ✅ should match the route
  className="mt-6 px-6 py-3 border-2 border-gray-800 rounded-full text-lg font-bold text-gray-800 hover:bg-gray-100"
>
  PLACE ORDER
</button>

      <p className="text-gray-600 mt-2">Takes less than 30s</p>

      {/* Footer Section */}
      <div className="flex flex-col items-center mt-8 text-gray-700 text-sm">
        <p>
          For Any Query -{" "}
          <a href="mailto:iyansindustries@gmail.com" className="text-blue-600">
            iyansindustries@gmail.com
          </a>
        </p>
        <p>📞 +91 8004774493</p>
      </div>

      {/* QR Section */}
      <div className="mt-6 flex flex-col items-center">
        <img src={qr} alt="QR Code" className="h-20" />
        <p className="text-gray-600 text-sm">Feedback</p>
      </div>
    </div>
    </>
  )
}

export default App
