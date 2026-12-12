import { useState } from "react";
import { IoPersonCircleOutline,IoCloseSharp } from "react-icons/io5";
function PopModel({data}){
    const { setPopUp, driver, title } = data;
    const setColor = (status) =>{
       if(status === "On Leave") {
        return 'bg-yellow-100';
       }
       else if(status === 'No work'){
        return 'bg-red-100';
       }
       else{
        return 'bg-green-100';
       }

    }
    const setTextColor = (status) =>{
        if(status === "On Leave"){
            return 'text-yellow-700';
        }
        else if(status === "No work"){
            return 'text-red-700';
        }
        else{
            return 'text-green-700';
        }
    }
    return(
        <div className="w-screen h-screen bg-opacity-30 fixed top-0 right-0 flex justify-center items-center bg-black/70">
            <div className="bg-white p-10 rounded-lg shadow-md flex flex-col gap-3 border-2 border-gray-200 w-90">
               <div className="flex items-end justify-end pt-0"><button className="cursor-pointer" onClick={()=>setPopUp(false)}><IoCloseSharp className="fill-current text-green-800 size-6.5"/></button></div> 
                <div className="flex flex-row items-start justify-centre gap-6 text-xl font-bold"><IoPersonCircleOutline className="fill-current text-green-800 size-8"/><h1>{title}</h1></div>
                <p><span className="font-bold">Name:</span> {driver.name}</p>
                <p><span className="font-bold">Phone Number: </span>{driver.number}</p>
                <p><span className="font-bold">Truck No:</span> {driver.truckno}</p>
                <p className="flex flex-row gap-3 font-bold">Current Status:<span className={` ${setColor(driver.status)} ${setTextColor(driver.status)} flex items-center justify-center rounded-md h-6 w-20 font-semibold`}> {driver.status}</span></p>
                <div className="flex flex-row gap-3.5 font-semibold">
                <button className="w-30 h-11 bg-[#42813f] whitespace-nowrap text-white font-xl border-none rounded-[10px] text-[15px] cursor-pointer text-center" onClick={()=>setPopUp(false)}>close</button>
                 <button className="text-center w-30 h-11 bg-[#fffffe] whitespace-nowrap  text-green-700 font-xl border-2  rounded-[10px] px-8 pt-5 pb-5 text-[15px] cursor-pointer flex justify-center items-center gap-2 hover:bg-[#f9fcf9cc]">Edit</button>
                </div>
            </div>
        </div>
    );
}
export default PopModel;
