import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import { useSelector } from "react-redux";
import HelpCardComp from "./HelpCardComp";
import CategorySelector from "./CategoryFilterComp";
import LocationFilter from "./LocationFilter";
import Pagination from "./Pagination";

const AllHelps = () => {
  const user = useSelector((state) => state.auth.user);
  const userId = user?._id || user?.id;

  const [searchParams] = useSearchParams();
  const [pincode, setPincode] = useState(searchParams.get("pincode") || "");
  const [categories, setCategories] = useState(searchParams.get("categories") || "");
  const [page, setPage] = useState(searchParams.get("page") || 1);
  const [perpage, setPerpage] = useState(searchParams.get("perpage") || 10);
  const [Allhelp, setAllhelp] = useState([]);
  const [totalpage, setTotalPage] = useState(1)
  useEffect(() => {
    setPincode(searchParams.get("pincode") || "");
    setCategories(searchParams.get("categories") || "");
    setPage(searchParams.get("page") || 1)
    setPerpage(searchParams.get("perpage") || 10)
  }, [searchParams]);

  const fetchHelp = async () => {
    let url = `https://server-easy-solution-2.onrender.com/help/get-help`;
    const params = new URLSearchParams();

    if (pincode) params.append("pincode", pincode);
    if (categories) params.append("categories", categories);
    if (userId) params.append("userId", userId);
    if (page && perpage) {
      params.append("page", page);
      params.append("perpage", perpage);
    }
    if (params.toString()) {
      url += `?${params.toString()}`;
    }

    console.log("Fetching with URL:", url);

    try {
      const response = await axios.get(url);
      console.log("Server Response:", response?.data);

      if (response?.status === 200) {
        setAllhelp(response?.data?.results || []);
        setTotalPage(response?.data?.totalPages)
      }
    } catch (error) {
      console.error("Error fetching help requests:", error);
    }
  };

  useEffect(() => {
    fetchHelp();
  }, [pincode, categories, userId, page, perpage]);

  return (
    <>
      <div className="container mx-auto p-6 flex flex-col lg:flex-row gap-6">
        {/* Left Sidebar */}
        <div className="lg:w-1/4 w-full">
          <LocationFilter onPincodeChange={setPincode} />
          <CategorySelector />
        </div>

        {/* Main Content */}
        <div className="lg:w-3/4 w-full">
          {Allhelp.length > 0 ? (
            Allhelp.map((help) => <HelpCardComp key={help._id} help={help} />)
          ) : (
            <h2 className="text-center text-gray-600 w-full">No Help Requests Available</h2>
          )}
          <Pagination totalPages={totalpage} onPageChange={() => { }} defaultPerPage={perpage} />
        </div>
      </div>
    </>
  );
};

export default AllHelps;
