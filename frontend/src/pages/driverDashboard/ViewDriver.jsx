import driverData from "../../data/DriverData";
import CardInfo from "../../components/CardInfo";
import { Link } from "react-router-dom";
import { FaPlus, FaEdit, FaEye } from "react-icons/fa";
import { RiDeleteBin5Fill } from "react-icons/ri";
import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import DriverInfo from "../../data/DriverInfo";
import PopModel from "../../components/PopModel";
function ViewDriver(){
    const [searchItem,UpdateSearchItem] = useState('');
    const [popUp, setPopUp] = useState(false);
    const [driver,selectedDriver] = useState(null);
     const title = "Driver Information";
    const searchLabelList = (Data)=> {
        UpdateSearchItem(Data)
        console.log(searchItem)
    }
    const filteredData = DriverInfo.filter((item) => {
    return (
        item.name.toLowerCase().includes(searchItem.toLowerCase()) ||
        item.number.toLowerCase().includes(searchItem.toLowerCase()) ||
        item.status.toLowerCase().includes(searchItem.toLowerCase()) ||
        item.truckno.toLowerCase().includes(searchItem.toLowerCase()) 
    );
    });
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

    const handlePopup = (item)=>{
        setPopUp(true);
        selectedDriver(item);
    }
    return(
            <div>
                <div className="pt-2.5 pb-3.5 text-2xl font-semibold">
                    <h2 className="font-bold text-[30px]">View Driver</h2>
                    <hr className="border-b border-gray-300 mt-1"/>
                    <CardInfo data={driverData()}/>
                </div>
                <hr className="border-b border-gray-300 mt-1"/>
                <div>
                    <div className="pt-3 flex flex-row justify-between mt-3">
                    <div className="relative flex items-center">
                    <FiSearch className="absolute w-10 h-6"/>
                    <input className="pl-13 border border-2px rounded-[10px] py-3 px-7" type="search" placeholder="Search by truck or name..." 
                    value={searchItem} onChange={(e) => searchLabelList(e.target.value)}/>
                    </div>
                <div><Link to="/addDriver">
                <button className="w-50 h-10 bg-[#42813f] whitespace-nowrap text-white font-medium border-none rounded-[10px] px-8 py-5 text-[17px] cursor-pointer flex items-center justify-center gap-2 hover:bg-[#1f5c1bcc] hover:shadow-[2px_2px_2px_2px_rgba(168,224,91,0.696)] transition-all ease-in hover:scale-105"><FaPlus/> Add Driver</button>
                </Link></div>
                </div>
                     <div className="border rounded-2xl border-gray-500 overflow-hidden mt-3">
                                    <table className="table-auto w-full h-75 border-collapse border-spacing-0 text-center">
                                        <thead>
                                            <tr className="border-b-2 border-gray-500 h-15 bg-green-50 font-bold text-lg px-4 py-3">
                                                <th>Driver Name</th>
                                                <th>Phone No</th>
                                                <th>Current Truck</th>
                                                <th>Status</th>
                                                <th>Details</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody className="h-80 divide-y divide-gray-200">
                                            {filteredData.map((item,index)=>(
                                                <tr key={index}>
                                                    <td>{item.name}</td>
                                                    <td>{item.number}</td>
                                                    <td>{item.truckno}</td>
                                                    <td className="w-30"><div  className={` ${setColor(item.status)} ${setTextColor(item.status)} flex items-center justify-center rounded-lg h-6 font-semibold`}>{item.status}</div>
                                                    </td>
                                                    <td><div className="flex flex-row justify-center text-lg gap-3"><button onClick={() => handlePopup(item)} className="flex items-center justify-center border-2 w-8 border-gray-300 rounded-[5px] h-7 cursor-pointer hover:scale-105 hover:shadow-[1px_1px_1px_lightGreen]"><FaEye className="fill-current text-green-800"/></button></div>
                                                    
                                                    </td>
                                                    <td><div className="flex flex-row justify-center text-lg gap-3"><button className="flex items-center justify-center border-2 w-8 border-gray-300 rounded-[5px] h-7 cursor-pointer hover:scale-105 hover:shadow-[1px_1px_1px_lightGreen]"><FaEdit className="fill-current text-green-800"/></button><button className="flex items-center justify-center border-2 w-8 border-gray-300 rounded-[5px] h-7 cursor-pointer hover:scale-105 hover:shadow-[1px_1px_1px_lightGreen] transition-all ease-in"><RiDeleteBin5Fill className="fill-current text-green-800"/></button></div></td>
                                                </tr>
                                            ))}
                                            <tr>
                    
                                            </tr>
                                        </tbody>
                                    </table>

                                    {popUp && (
                                                <PopModel
                                                    data={{setPopUp,driver, title }}/>
                                            )}
                                </div>
                </div>
            </div>
        );
}

export default ViewDriver;