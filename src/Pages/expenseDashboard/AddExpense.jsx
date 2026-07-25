import { useState } from "react";
import { IoReceiptOutline,IoPersonOutline  } from "react-icons/io5";
import { TbReceiptRupee } from "react-icons/tb";
import { FaRupeeSign } from "react-icons/fa";
import { PiTruckDuotone,PiGasPumpBold, PiReceiptLight  } from "react-icons/pi";
import { RxReset } from "react-icons/rx";
import { GiHomeGarage } from "react-icons/gi";
function AddExpense() {
    const inputDesign = "border-1 p-2 pl-9 text-semibold mt-2 pt-0.5 rounded-[10px] bg-neutral-50 ";
    const fieldDesign = "text-semibold text-lg flex flex-col pb-2";
    const iconDivDesign = "relative flex items-center";
    const iconDesign = "absolute w-5 h-5 left-3 text-gray-500";
    const [category, setCategory] = useState("fuel");
    const [amount, setAmount] = useState("");
    const [date, setDate] = useState("");
    const [truckNo, setTruckNo] = useState("");
    const [place, setPlace] = useState("");
    const [garageName, setGarageName] = useState("");
    const [driverName, setDriverName] = useState("");
    const renderConditionalFields = () => {
        if (category === "challan") {
            return (
                <div>
                    <div className={fieldDesign}><label>Place</label>
                    <div className={iconDivDesign}><PiReceiptLight className={iconDesign}/><input  placeholder="enter here place name"  name="place" className={`${inputDesign} w-160`} value={place} onChange={(e) => setPlace(e.target.value)}/></div>
                </div></div>
            );
        } else if (category === "repair") {
            return (
                <div>
                    <div className={fieldDesign}><label>Garage Name</label>
                    <div className={iconDivDesign}><GiHomeGarage className={iconDesign}/><input placeholder="enter here garage name" name="garageName" className={`${inputDesign} w-160`} value={garageName} onChange={(e) => setGarageName(e.target.value)} /></div></div>
                </div>
            );c
        } else if (category === "salary") {
            return (
                <div className={fieldDesign}>
                    <label>Driver Name</label>
                    <div className={iconDivDesign}><IoPersonOutline className={iconDesign}/><input placeholder="enter here driver name" name="driverName" className={`${inputDesign} w-160`} value={driverName} onChange={(e) => setDriverName(e.target.value)}/></div>
                </div>
            );
        } else if (category === "tolltax") {
            return (
                <div>
                    <div className={fieldDesign}><label>Toll Tax Place</label>
                    <div className={iconDivDesign}><PiReceiptLight className={iconDesign}/><input placeholder="enter here toll place" name="tollPlace" className={`${inputDesign} w-160`} value={place} onChange={(e) => setPlace(e.target.value)}/></div></div>
                </div>
            );
        }
        else if (category === "fuel"){
                return(
                    <div className={fieldDesign}>
                    <label>Petrol Pump</label>
                    <div className={iconDivDesign}><PiGasPumpBold className={iconDesign}/><input placeholder="eg:- Nayara Pump,Sola" name="pump" id="pump" className={`${inputDesign} w-160`} value={place} onChange={(e)=> setPlace(e.target.value)}/>
                    </div></div>

                );
        }
        return null;
    };

    return (
        <div>
            <div className="rounded-xl border-2 border-gray-300 w-170 p-6 shadow-[0_0_15px_#1e8d3833] bg-white h-140">
                <div className="text-center font-semibold text-2xl flex items-center gap-3"><div className="bg-green-100 w-9 h-9 flex justify-center items-center rounded-[5px]"><TbReceiptRupee className="text-green-700 stroke-current"/></div> Add Expense</div> 
                <form>
                    <div className={fieldDesign}>
                    <label>Category</label> 
                    <select id="category" name="category" className={inputDesign} value={category} onChange={(e) => setCategory(e.target.value)}>
                        <option value="fuel">Fuel</option>
                        <option value="challan">Challan</option>
                        <option value="repair">Truck Repair</option>
                        <option value="salary">Driver Salary</option>
                        <option value="tolltax">Toll Tax</option>
                    </select>
                    </div>
                    
                    
                    <div className="flex flex-row gap-8"><div className={fieldDesign}><label>Amount</label>
                    <div className={iconDivDesign}><FaRupeeSign className={iconDesign}/><input placeholder="enter expense value"  name="amt" id="amt" className={inputDesign} value={amount} onChange={(e) => setAmount(e.target.value)} /></div></div>
                    <div className={fieldDesign}><label>Date</label>
                    <input type="date" name="date"  id="date"  className={`${inputDesign} w-77`} value={date} onChange={(e) => setDate(e.target.value)}  /></div></div>

                    <div className={fieldDesign}><label>Truck Number</label>
                    <div className={iconDivDesign}><PiTruckDuotone className={iconDesign}/><input placeholder="enter here truck number" name="truckno" className={`${inputDesign} w-160`} value={truckNo} onChange={(e) => setTruckNo(e.target.value)}/></div></div>
                    {renderConditionalFields()}
                    <div className="flex flex-row gap-2">
                    <button className="text-center w-full h-2.5 bg-[#42813f] whitespace-nowrap mt-1 text-white font-lg border-none rounded-[10px] px-8 pt-5 pb-5 text-[17px] cursor-pointer flex justify-center items-center gap-2 hover:bg-[#1f5c1bcc]"><IoReceiptOutline />Save Expense</button>
                    <button className="text-center w-full h-2.5 bg-[#fffffe] whitespace-nowrap mt-1 text-green-700 font-lg border-2  rounded-[10px] px-8 pt-5 pb-5 text-[17px] cursor-pointer flex justify-center items-center gap-2 hover:bg-[#f9fcf9cc]"><RxReset />Reset </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AddExpense;   