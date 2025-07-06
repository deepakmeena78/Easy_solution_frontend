import { IoLocationOutline } from "react-icons/io5";
import { IoCallOutline } from "react-icons/io5";
import { MdOutlineChat } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa6";
import { useState } from "react";
import { IoIosSend } from "react-icons/io";
import axios from "axios";
import toast from "react-hot-toast";

const ContactUs = () => {
  const [loading, setLoading] = useState(false);
  const [contactData, setContactData] = useState({
    email: "",
    name: "",
    mobile: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    setErrors({});
    const { name, value } = e.target;

    if (name === "mobile" && !/^\d+$/.test(value) && value !== "") {
      return;
    }
    setContactData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    if (!contactData.name || !contactData.email || !contactData.mobile || !contactData.message) {
      setErrors({ message: "All fields are required" });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(contactData.email)) {
      setErrors({ email: "Invalid email format" });
      return;
    }

    if (!/^\d{10}$/.test(contactData.mobile)) {
      setErrors({ mobile: "Invalid mobile number (must be 10 digits)" });
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post("https://server-easy-solution-2.onrender.com/contact/create", contactData);

      if (response.status === 201) {
        toast.success("Message sent successfully!");
        setContactData({ email: "", name: "", mobile: "", message: "" });
      }
    } catch (error) {
      console.error("Error:", error);
      setErrors(error.response?.data?.errors || { message: "Server error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto bg-white rounded-lg py-6 px-4">
      <div className="grid lg:grid-cols-3 gap-6 items-center">
        <div className="grid grid-cols-2 gap-4">
          <InfoCard Icon={IoLocationOutline} title="Visit office" content="123 Main Street, City, Country" />
          <InfoCard Icon={IoCallOutline} title="Call us" content="+158 996 888" />
          <InfoCard Icon={FaWhatsapp} title="Chat to us" content="info@example.com" />
          <InfoCard Icon={MdOutlineChat} title="Fax" content="+1-548-2588" />
        </div>
        <div className="lg:col-span-2 bg-gray-100 rounded-lg p-6">
          <h2 className="text-2xl font-bold text-center mb-6">Get In Touch</h2>
          <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
            <InputField type="text" name="name" placeholder="Name" value={contactData.name} onChange={handleInputChange} error={errors.name} />
            <InputField type="text" name="email" placeholder="Email" value={contactData.email} onChange={handleInputChange} error={errors.email} />
            <InputField type="text" name="mobile" placeholder="Mobile No." maxLength={10} value={contactData.mobile} onChange={handleInputChange} error={errors.mobile} />
            <TextArea name="message" placeholder="Message" rows={6} value={contactData.message} onChange={handleInputChange} error={errors.message} />
            <button type="submit" disabled={loading} className="w-full bg-green-500 text-white rounded-md py-3 flex items-center justify-center gap-2">
              <IoIosSend className="h-6 w-6" /> {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
      <div className="mt-12">
        <iframe
          src="https://www.google.com/maps/embed?..."
          width="100%"
          height="400"
          className="rounded-lg border"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
};

const InfoCard = ({ Icon, title, content }) => (
  <div className="flex flex-col items-center justify-center rounded-lg p-4 text-center border border-gray-300 shadow-md">
    <Icon className="text-3xl text-blue-600" />
    <h4 className="text-gray-800 font-bold mt-2">{title}</h4>
    <p className="text-gray-600 text-sm mt-1">{content}</p>
  </div>
);

const InputField = ({ type, name, placeholder, value, onChange, error }) => (
  <div>
    <input type={type} name={name} placeholder={placeholder} value={value} onChange={onChange} className="w-full border rounded-md py-2 px-3 outline-none" />
    {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
  </div>
);

const TextArea = ({ name, placeholder, rows, value, onChange, error }) => (
  <div>
    <textarea name={name} placeholder={placeholder} rows={rows} value={value} onChange={onChange} className="w-full border rounded-md py-2 px-3 outline-none" />
    {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
  </div>
);

export default ContactUs;
