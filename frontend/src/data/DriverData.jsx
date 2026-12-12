import { FaRoute } from "react-icons/fa";
import { TbSteeringWheel } from "react-icons/tb";
import { FaPersonWalkingLuggage } from "react-icons/fa6";
import { MdOutlinePeopleAlt } from "react-icons/md";
import { RiErrorWarningLine } from "react-icons/ri";
function DriverData(){
const driverData = [
     {
                title: "Total Driver",
                number:"15",
                icon: <MdOutlinePeopleAlt />,
                iconColorBg: "bg-green-300",
                iconColor:"text-green-900",
                shadowColor: "shadow-[0_0_15px_green]",
            },
            {
                title: "On-Trip Driver",
                number: 8,
                icon: <FaRoute />,
                iconColorBg: "bg-blue-300",
                iconColor: "text-blue-900",
                shadowColor: "shadow-[0_0_15px_blue]",
            },
            {
                title: "On leave",
                number:4,
                icon: <FaPersonWalkingLuggage />,
                iconColorBg: "bg-purple-300",
                iconColor: "text-purple-900",
                shadowColor: "shadow-[0_0_15px_purple]",
            },
            {
                title: "No work alloted",
                number: 3,
                icon: <RiErrorWarningLine />,
                iconColorBg: "bg-orange-300",
                iconColor: "text-orange-900",
                shadowColor: "shadow-[0_0_15px_orange]",
            }

];
return driverData;
}

export default DriverData;