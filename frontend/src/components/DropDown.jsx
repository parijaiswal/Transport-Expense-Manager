import { useState } from "react";
import { FaAngleUp, FaAngleDown, FaCheck  } from "react-icons/fa";
function DropDown({ options,onSelect }){
    const [display,setDisplay] = useState(false);
    const toggleOpen = () =>{
        setDisplay(!display)
    }
    const [text,setText] = useState("select");
    return(
        <div className="flex flex-col justify-center items-center">
            <div className="relative z-50">
                <div onClick={toggleOpen}>
                    <div className="w-60 p-2 pr-6 border rounded-lg bg-white cursor-pointer">
                        <button type="button">
                            {text}
                        </button>
                    </div>
                    <div className="absolute top-1/2 -translate-y-1/2 right-1 cursor-pointer z-50">
                        {display ? <FaAngleUp/> : <FaAngleDown/>}
                    </div>
                </div>
                    <div className="absolute top-[105%] w-60">
                        <div className="flex flex-col">
                        {display && (
                            <div className="border-2 border-gray-300 rounded-xl bg-white p-2 cursor-pointer">
                                {options.map((option, index) => (
                                    <div key={index} className="bg-white rounded-lg shadow-md h-auto p-2 mt-1 transition-transform duration-300 ease-out hover:scale-105  hover:bg-green-100  cursor-pointer flex flex-row justify-between" onClick={()=>{setText(option);setDisplay(false);onSelect(option)}}>
                                        <div>{option}</div>
                                        <div className="text-green-300">{option===text &&<FaCheck/>}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                        </div>
                 </div>
            </div>
        </div>
    );
}

export default DropDown;