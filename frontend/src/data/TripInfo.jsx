import { TbRoute, TbTruckDelivery, TbReceiptRupee} from "react-icons/tb";
import { MdPendingActions } from "react-icons/md";
function DriverData(){
const driverData = [
     {
                title: "Total Trips",
                number:"15",
                icon: <TbRoute />,
                iconColorBg: "bg-green-300",
                iconColor:"text-green-900",
                shadowColor: "shadow-[0_0_15px_green]",
            },
            {
                title: "On Way Trips",
                number: 8,
                icon: <TbTruckDelivery />,
                iconColorBg: "bg-blue-300",
                iconColor: "text-blue-900",
                shadowColor: "shadow-[0_0_15px_blue]",
            },
            {
                title: "Pending Trips",
                number:4,
                icon: <MdPendingActions />,
                iconColorBg: "bg-purple-300",
                iconColor: "text-purple-900",
                shadowColor: "shadow-[0_0_15px_purple]",
            },

            {
                title: "Total Bills",
                number:"₹95000",
                icon: <TbReceiptRupee />,
                iconColorBg: "bg-pink-300",
                iconColor: "text-pink-900",
                shadowColor: "shadow-[0_0_15px_purple]",
            },
            
            

];
return driverData;
}

export default DriverData;