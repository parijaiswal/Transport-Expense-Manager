import { useState } from "react";
import { IoReceiptOutline,IoPersonOutline  } from "react-icons/io5";
import { FaPhoneAlt,FaMoneyBillWave,FaMoneyCheck } from "react-icons/fa";
import { RxReset } from "react-icons/rx";
import { GiHomeGarage } from "react-icons/gi";
import { GoPerson } from "react-icons/go";
import { BsPersonFill,BsFileEarmarkPerson } from "react-icons/bs";
import { LuTruck } from "react-icons/lu";
import { MdOutlinePhotoCameraFront } from "react-icons/md";

function AddDriver() {
    const inputDesign = "border-1 p-2 pl-9 text-semibold mt-2 pt-0.5 rounded-[10px] bg-neutral-50 ";
    const fieldDesign = "text-bold text-lg flex flex-col pb-3";
    const iconDivDesign = "relative flex items-center";
    const iconDesign = "absolute w-5 h-5 left-3 text-gray-500";
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [File, setFile] = useState("");
    const [truckNo, setTruckNo] = useState("");
    const [sal,setSal] = useState();
    
    return (
        <div>
            <div className="rounded-xl border-2 border-gray-300 w-170 p-6 shadow-[0_0_15px_#1e8d3833] bg-white h-150">
                <div className="text-center font-semibold text-2xl flex items-center gap-3 pb-2"><div className="bg-green-100 w-9 h-9 flex justify-center items-center rounded-[5px]"><BsPersonFill className="text-green-700 stroke-current"/></div> Add Driver</div> 
                <form>
                    <div className={fieldDesign}>
                    <label>Name</label> 
                    <div className={iconDivDesign}><GoPerson className={iconDesign}/><input placeholder="enter driver name"  name="dname" id="dname" className={`${inputDesign} w-160`} value={name} onChange={(e) => setName(e.target.value)} /></div>
                    </div>
                    <div className="flex flex-row gap-8"><div className={fieldDesign}><label>Phone number</label>
                    <div className={iconDivDesign}><FaPhoneAlt className={iconDesign}/><input placeholder="eg:- 1231234543"  name="phone" id="phone" className={inputDesign} value={phone} onChange={(e) => setPhone(e.target.value)} /></div></div>
                    <div className={fieldDesign}><label>Truck Number</label>
                    <div className={iconDivDesign}><LuTruck className={iconDesign}/><input type="truckno" name="trcukno"  id="truckno"  placeholder="eg:- GJ01SB1234" className={`${inputDesign} w-77`} value={truckNo} onChange={(e) => setTruckNo(e.target.value)}  /></div></div></div>
                    <div className={fieldDesign}><label>Upload Driver License</label>
                    <div className={iconDivDesign}><FaMoneyCheck className={iconDesign}/><input type="file"  className={`${inputDesign} w-160 file:rounded-md file:p-1 file:border-2 file:border-green-700 pt-2.5 file:w-auto file:text-[16px] file:font-semibold file:text-green-800 file:h-8.5`} value={File} onChange={(e) => setFile(e.target.value)}/></div></div>

                    <div className={fieldDesign}><label>Upload Driver Photo</label>
                    <div className={iconDivDesign}><MdOutlinePhotoCameraFront className={iconDesign}/><input type="file"  className={`${inputDesign} w-160  file:rounded-md file:p-1 file:border-2 file:border-green-700 pt-2.5 file:w-auto file:text-[16px] file:font-semibold file:text-green-800 file:h-8.5`} value={File} onChange={(e) => setFile(e.target.value)}/></div></div>
                     <div className={fieldDesign}><label>Enter Salary(Per Month)</label>
                    <div className={iconDivDesign}><FaMoneyBillWave className={iconDesign}/><input type="salary" name="salary"  id="salary"  placeholder="eg:- 15000" className={`${inputDesign} w-160`} value={sal} onChange={(e) => setSal(e.target.value)}  /></div></div>

                    <div className="flex flex-row gap-2">
                    <button className="text-center w-full h-2.5 bg-[#42813f] whitespace-nowrap mt-1 text-white font-lg border-none rounded-[10px] px-8 pt-5 pb-5 text-[17px] cursor-pointer flex justify-center items-center gap-2 hover:bg-[#1f5c1bcc]"><BsFileEarmarkPerson />Save Driver Details</button>
                    <button className="text-center w-full h-2.5 bg-[#fffffe] whitespace-nowrap mt-1 text-green-700 font-lg border-2  rounded-[10px] px-8 pt-5 pb-5 text-[17px] cursor-pointer flex justify-center items-center gap-2 hover:bg-[#f9fcf9cc]"><RxReset />Reset </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AddDriver;   