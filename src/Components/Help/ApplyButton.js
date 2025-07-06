import axios from 'axios';
import React from 'react'
import toast from 'react-hot-toast';
import { FaCheckCircle } from 'react-icons/fa'
import { useSelector } from 'react-redux';

const ApplyButton = ({ HelpData }) => {
    const user = useSelector((state) => state.auth.user); // Redux state se user data
    const userId = user?._id || user?.id;

    const HelpApply = {
        help: HelpData?._id,
        help_seeker: HelpData?.help_seeker,
        offerd_by: userId
    };

    console.log(HelpApply);

    const HandleApply = async () => {
        try {
            const response = await axios.post("https://server-easy-solution-2.onrender.com/help-provider/create", HelpApply);
            if (response.status === 201) {
                toast.success("Apply Successful");
            }
        } catch (error) {
            console.error("Error:", error);
            toast.error("Already applied");
        }
    };

    return (
        <>
            <button onClick={() => HandleApply} className="flex items-center gap-2 px-5 py-2 text-sm border border-green-500 text-green-600 rounded-md transition-colors hover:bg-green-100">
                <FaCheckCircle /> Apply
            </button>
        </>
    )
}
export default ApplyButton
