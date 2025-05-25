// import axios from "axios";
// import { useEffect, useState } from "react";
// import toast from "react-hot-toast";
// import { FaBell, FaUserPlus, FaCheck, FaTimes } from "react-icons/fa";
// import { useSelector } from "react-redux";
// import PopupModal from "../Help/PopupModal";


// const ApplyRequestNotification = () => {
//     const user = useSelector((state) => state.auth.user);
//     const userId = user?._id || user?.id;
//     const [requestId, setRequestId] = useState("");

//     const [ShowModal, setShowModal] = useState(false);

//     const [requests, setRequests] = useState([]);
//     const [status, setStatus] = useState('');
//     const HandleStatus = async (type) => {
//         try {
//             const response = await axios.post(`http://localhost:3200/help-provider/change-status/${requestId}?status=${status}`);
//             console.log("Server Response:", response.data);
//             if (response.status === 200) {
//                 setRequests(response.data.result || []);
//             }
//         } catch (error) {
//             console.error("Error:", error);
//         }
//         finally {
//             setShowModal(false);
//         }
//     }


//     useEffect(() => {
//         if (status && requestId) {
//             HandleStatus()
//         }
//     }, [, status, requestId])
//     useEffect(() => {
//         if (!userId) return;
//         const fetchHelp = async () => {
//             try {
//                 const response = await axios.get(`http://localhost:3200/help-provider/help-request/${userId}`);
//                 console.log("Server Response:", response.data);

//                 if (response.status === 200) {
//                     setRequests(response.data.result || []);
//                 }
//             } catch (error) {
//                 console.error("Error:", error);
//             }
//         };
//         fetchHelp();
//     }, [userId]);

//     return (

//         <div className="flex-1 p-5">
//             <div className="w-full h-screen bg-white shadow-md flex flex-col">
//                 {/* Notification Header */}
//                 <div className="flex items-center justify-between p-4 bg-gray-200">
//                     <div className="flex items-center gap-2">
//                         <FaBell className="text-2xl text-gray-700" />
//                         <span className="font-semibold text-gray-800 text-lg">Apply Requests</span>
//                         {requests.length > 0 && (
//                             <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
//                                 {requests.length}
//                             </span>
//                         )}
//                     </div>
//                     <button className="text-sm text-blue-600 hover:underline" onClick={() => setRequests([])}>Clear All</button>
//                 </div>

//                 {/* Requests Container */}
//                 <div className="flex-grow overflow-y-auto p-4">
//                     {requests.length > 0 ? (
//                         requests.map((data, index) => (
//                             <div
//                                 key={index}
//                                 className="flex items-center justify-between p-4 bg-gray-100 rounded-lg shadow-md mb-3"
//                             >
//                                 <div className="flex items-center gap-3">
//                                     <img
//                                         src={`http://localhost:3200/${data.help.gallery[0]}`}
//                                         alt="Help Image"
//                                         className="w-12 h-12 rounded-lg object-cover"
//                                     />
//                                     <div>
//                                         <p className="text-lg font-semibold">Help: {data.help.title}</p>
//                                         <p className="text-sm text-gray-600">Provider: {data.offerd_by.name}</p>
//                                     </div>
//                                 </div>
//                                 <div className="flex gap-2">
//                                     <button
//                                         onClick={() => {
//                                             setRequestId(data?._id)
//                                             setStatus("accepted")
//                                         }}
//                                         className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 flex items-center gap-1"
//                                     >
//                                         <FaCheck /> Accept
//                                     </button>
//                                     <button
//                                         onClick={() => {
//                                             setRequestId(data?._id)
//                                             setStatus("rejected")
//                                             setShowModal(true)
//                                         }}
//                                         className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 flex items-center gap-1"
//                                     >
//                                         <FaTimes /> Reject
//                                     </button>
//                                 </div>
//                             </div>
//                         ))
//                     ) : (
//                         <p className="p-4 text-lg text-gray-500 text-center">No new requests</p>
//                     )}
//                 </div>
//             </div>
//             <PopupModal isOpen={ShowModal} onClose={() => setShowModal(false)} onConfirm={() => { HandleStatus() }} title={"Hejsklkdhskhdkshkfh"} message={"kardu delete"} />
//         </div>
//     );
// };

// export default ApplyRequestNotification;

































import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FaBell, FaCheck, FaTimes } from "react-icons/fa";
import { useSelector } from "react-redux";
import PopupModal from "../Help/PopupModal";

const ApplyRequestNotification = () => {
    const user = useSelector((state) => state.auth.user);
    const userId = user?._id || user?.id;
    const [requestId, setRequestId] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [requests, setRequests] = useState([]);
    const [status, setStatus] = useState("");

    const handleStatus = async (reqId, newStatus) => {
        try {
            const response = await axios.post(
                `http://localhost:3200/help-provider/change-status/${reqId}?status=${newStatus}`
            );
            console.log("Server Response:", response.data);
            if (response.status === 200) {
                toast.success(`${newStatus} succesfully`);
                setStatus("");
                fetchHelp();
            }
        } catch (error) {
            console.error("Error:", error);
        } finally {
            setShowModal(false);
        }
    };

    const fetchHelp = async () => {
        try {
            const response = await axios.get(
                `http://localhost:3200/help-provider/help-request/${userId}`
            );
            console.log("Server Response:", response.data);
            if (response.status === 200) {
                setRequests(response.data.result || []);
            }
        } catch (error) {
            console.error("Error:", error);
        }
    };

    useEffect(() => {
        if (userId) {
            fetchHelp();
        }
    }, [userId]);



    return (
        <div className="flex-1 p-5">
            <div className="w-full h-screen bg-white shadow-md flex flex-col">
                {/* Notification Header */}
                <div className="flex items-center justify-between p-4 bg-gray-200">
                    <div className="flex items-center gap-2">
                        <FaBell className="text-2xl text-gray-700" />
                        <span className="font-semibold text-gray-800 text-lg">Apply Requests</span>
                        {requests.length > 0 && (
                            <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                                {requests.length}
                            </span>
                        )}
                    </div>
                    {/* <button className="text-sm text-blue-600 hover:underline" onClick={() => setRequests([])}>
                        Clear All
                    </button> */}
                </div>

                {/* Requests Container */}
                <div className="flex-grow overflow-y-auto p-4">
                    {requests.length > 0 ? (
                        requests.map((data, index) => (
                            <div
                                key={index}
                                className="flex items-center justify-between p-4 bg-gray-100 rounded-lg shadow-md mb-3"
                            >
                                <div className="flex items-center gap-3">
                                    <img
                                        src={data.help.gallery?.[0] ? `http://localhost:3200/${data.help.gallery[0]}` : "default-image.jpg"}
                                        alt="Help Image"
                                        className="w-12 h-12 rounded-lg object-cover"
                                    />
                                    <div>
                                        <p className="text-lg font-semibold">Help: {data.help.title}</p>
                                        <p className="text-sm text-gray-600">Provider: {data.offerd_by.name}</p>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => handleStatus(data._id, "accepted")}
                                        className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 flex items-center gap-1"
                                    >
                                        <FaCheck /> Accept
                                    </button>
                                    <button
                                        onClick={() => {
                                            setRequestId(data._id);
                                            setStatus("rejected");
                                            setShowModal(true);
                                        }}
                                        className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 flex items-center gap-1"
                                    >
                                        <FaTimes /> Reject
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="p-4 text-lg text-gray-500 text-center">No new requests</p>
                    )}
                </div>
            </div>
            <PopupModal
                isOpen={showModal}
                onClose={() => setShowModal(false)}
                onConfirm={() => handleStatus(requestId, "rejected")}
                title={"Reject Request"}
                message={"Are you sure you want to reject this request?"}
            />
        </div>
    );
};

export default ApplyRequestNotification;