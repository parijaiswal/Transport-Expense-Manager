import { FiSearch } from "react-icons/fi";
import ViewExpData from "../../data/ViewExpData";
import CardInfo from "../../components/CardInfo";
import { Link } from "react-router-dom";
import { FaPlus, FaEdit } from "react-icons/fa";
import { RiDeleteBin5Fill } from "react-icons/ri";
import { useState } from "react";
import ViewDataFile from "../../data/ViewDataFile";
function ViewExp(){
    const [searchItem,UpdateSearchItem] = useState('');
    const searchLabelList = (Data)=> {
        UpdateSearchItem(Data)
        console.log(searchItem)
    }
    const filteredData = ViewDataFile.filter((item) => {
    return (
        item.number.toLowerCase().includes(searchItem.toLowerCase()) ||
        item.type.toLowerCase().includes(searchItem.toLowerCase()) ||
        item.place.toLowerCase().includes(searchItem.toLowerCase()) ||
        item.amount.toLowerCase().includes(searchItem.toLowerCase()) ||
        item.number.toLowerCase().includes(searchItem.toLowerCase())
    );
});

    return(
        <div>
            <div className="pt-2.5 pb-3.5 text-2xl font-semibold">
                <h2 className="font-bold text-[30px]">View Expense</h2>
                <hr className="border-b border-gray-300 mt-1"/>
                <CardInfo data={ViewExpData()}/>
            </div>
            <hr className="border-b border-gray-300 mt-1"/>
            <div className="pt-3 flex flex-row justify-between mt-3">
                    <div className="relative flex items-center">
                    <FiSearch className="absolute w-10 h-6"/>
                    <input className="pl-13 border border-2px rounded-[10px] py-3 px-7" type="search" placeholder="Search by truck, category or place..." 
                    value={searchItem} onChange={(e) => searchLabelList(e.target.value)}/>
                    </div>
                <div><Link to="/addexp">
                <button className="w-50 h-10 bg-[#42813f] whitespace-nowrap text-white font-medium border-none rounded-[10px] px-8 py-5 text-[17px] cursor-pointer flex items-center justify-center gap-2 hover:bg-[#1f5c1bcc] hover:shadow-[2px_2px_2px_2px_rgba(168,224,91,0.696)] transition-all ease-in hover:scale-105"><FaPlus/> Add Expenses</button>
                </Link></div>
            </div>
            <div className="border rounded-2xl border-gray-500 overflow-hidden mt-3">
                <table className="table-auto w-full h-75 border-collapse border-spacing-0 text-center">
                    <thead>
                        <tr className="border-b-2 border-gray-500 h-15 bg-green-50 font-bold text-lg">
                            <th>Date</th>
                            <th>Truck No</th>
                            <th>Category</th>
                            <th>Description</th>
                            <th>Amount</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody className="h-80 divide-y divide-gray-200">
                        {filteredData.map((item,index)=>(
                            <tr key={index}>
                                <td>{item.date}</td>
                                <td>{item.number}</td>
                                <td>{item.type}</td>
                                <td>{item.place}</td>
                                <td>{item.amount}</td>
                                <td><div className="flex flex-row justify-center text-lg gap-3"><button className="flex items-center justify-center border-2 w-8 border-gray-300 rounded-[5px] h-7 cursor-pointer hover:scale-105 hover:shadow-[1px_1px_1px_lightGreen]"><FaEdit className="fill-current text-green-800"/></button><button className="flex items-center justify-center border-2 w-8 border-gray-300 rounded-[5px] h-7 cursor-pointer hover:scale-105 hover:shadow-[1px_1px_1px_lightGreen] transition-all ease-in"><RiDeleteBin5Fill className="fill-current text-green-800"/></button></div></td>
                            </tr>
                        ))}
                        <tr>

                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}
export default ViewExp;