import { useState } from "react";
import { IoReceiptOutline,IoPersonOutline  } from "react-icons/io5";
import { FaPhoneAlt } from "react-icons/fa";
import { RxReset } from "react-icons/rx";
import { LuTruck } from "react-icons/lu";
import { MdOutlinePhotoCameraFront, MdOutlinePersonPinCircle } from "react-icons/md";
import { FaIndianRupeeSign } from "react-icons/fa6";
import { TbTruckDelivery } from "react-icons/tb";
import { FiMapPin } from "react-icons/fi";
function addTrip(){
        const inputDesign = "border-1 p-2 pl-4 text-semibold mt-2 pt-0.5 rounded-[10px] bg-neutral-50 ";
        const fieldDesign = "text-bold text-lg pb-3";
        const iconDivDesign = "bg-gray-50";
        const iconDesign = "w-5 h-5 left-3 text-gray-500";
        const [name, setName] = useState("");
        const [phone, setPhone] = useState("");
        const [File, setFile] = useState("");
        const [truckNo, setTruckNo] = useState("");
        const [sal,setSal] = useState();

    return(
        <div>
             <div>
                    <div className="rounded-xl border-2 border-gray-300 w-170 p-6 shadow-[0_0_15px_#1e8d3833] bg-white h-auto">
                            <div className="text-center font-semibold text-2xl flex items-center gap-3 pb-2"><div className="bg-green-100 w-9 h-9 flex justify-center items-center rounded-[5px]"><TbTruckDelivery className="text-green-700 stroke-current"/></div> Add Trip</div> 
                            <form>
                                <div className="flex flex-col gap-3 mt-2">
                                    <div className="flex flex-row text-xl gap-3 text-green-800"><MdOutlinePersonPinCircle className="w-6 h-7"/>Assignment</div>
                                    <div className="flex flex-row gap-8">
                                        <div className={fieldDesign}><label>Driver</label>
                                        <div className={iconDivDesign}><input name="phone" id="phone" className={`${inputDesign} w-45`} value={phone} onChange={(e) => setPhone(e.target.value)} /></div></div>
                                        <div className={fieldDesign}><label>Truck Number</label>
                                        <div className={iconDivDesign}><input type="truckno" name="trcukno"  id="truckno" className={`${inputDesign} w-45`} value={truckNo} onChange={(e) => setTruckNo(e.target.value)}  /></div></div>
                                        <div className={fieldDesign}><label>Client Name</label>
                                        <div className={iconDivDesign}><input type="truckno" name="trcukno"  id="truckno" className={`${inputDesign} w-45`} value={truckNo} onChange={(e) => setTruckNo(e.target.value)}  /></div></div>
                                    </div>
                                </div>

                                <hr className="border-b border-gray-200 mt-1"/>

                                <div className="flex flex-col gap-3 mt-2">
                                    <div className="flex flex-row text-xl gap-3 text-blue-400"><FiMapPin className="w-5 h-7 "/>Route</div>
                                    <div className="flex flex-row gap-8">
                                        <div className={fieldDesign}><label>Pickup Location</label>
                                        <div className={iconDivDesign}><input name="phone" id="phone" placeholder="eg:- S.G Road, Ahemdabad" className={`${inputDesign} w-70`} value={phone} onChange={(e) => setPhone(e.target.value)} /></div></div>
                                        <div className={fieldDesign}><label>Dropoff Location</label>
                                        <div className={iconDivDesign}><input type="truckno" name="trcukno" placeholder="eg:- Gota, Ahmedabad"  id="truckno" className={`${inputDesign} w-70`} value={truckNo} onChange={(e) => setTruckNo(e.target.value)}  /></div></div>
                                    </div>
                                    <div className={fieldDesign}><label>Distance[in Km.]</label>
                                        <div className={iconDivDesign}><input type="truckno" name="trcukno"  id="truckno" placeholder="eg:- 60Km" className={`${inputDesign} w-70`} value={truckNo} onChange={(e) => setTruckNo(e.target.value)}  /></div></div>
                                </div>

                                <hr className="border-b border-gray-200 mt-1"/>

                                <div className="flex flex-col gap-3 mt-2">
                                    <div className="flex flex-row text-xl gap-3 text-green-800"><FaIndianRupeeSign className="w-3.5 h-7"/>Payment Details</div>
                                    <div className="flex flex-row gap-8">
                                        <div className={fieldDesign}><label>Client Bill</label>
                                        <div className={iconDivDesign}><input name="phone" id="phone" placeholder="eg:- ₹10,000" className={`${inputDesign} w-70`} value={phone} onChange={(e) => setPhone(e.target.value)} /></div></div>
                                        <div className={fieldDesign}><label>Driver Payment</label>
                                        <div className={iconDivDesign}><input type="truckno" name="trcukno" placeholder="eg:- ₹1,000"  id="truckno" className={`${inputDesign} w-70`} value={truckNo} onChange={(e) => setTruckNo(e.target.value)}  /></div></div>
                                    </div>
                                </div>
                                
                                
            
                                <div className="flex flex-row gap-2">
                                <button className="text-center w-full h-2.5 bg-[#42813f] whitespace-nowrap mt-1 text-white font-lg border-none rounded-[10px] px-8 pt-5 pb-5 text-[17px] cursor-pointer flex justify-center items-center gap-2 hover:bg-[#1f5c1bcc]">Save Trip</button>
                                <button className="text-center w-full h-2.5 bg-[#fffffe] whitespace-nowrap mt-1 text-green-700 font-lg border-2  rounded-[10px] px-8 pt-5 pb-5 text-[17px] cursor-pointer flex justify-center items-center gap-2 hover:bg-[#f9fcf9cc]"><RxReset />Reset </button>
                                </div>
                            </form>
                        </div>
                    </div>
        </div>
    );
}

export default addTrip;
