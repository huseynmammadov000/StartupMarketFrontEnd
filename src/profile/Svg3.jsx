import React, { useEffect, useState } from "react";
// import TagButton from "../startup/TagButton";//
import RelatedPost from "../startup/RelatedPost";//
import { useAuthStore } from "../store/authStore";//
import { useNavigate } from "react-router-dom";//
import { useLoading } from "../../LoadingContext";//
import { useFetchWithAuth } from "../utils/fetchWithAuth";//

const Svg3 = ({ id, role }) => {
  const { logout } = useAuthStore();
  const navigate = useNavigate();
  const { setLoading } = useLoading();
  const { fetchWithAuth } = useFetchWithAuth();
  const [startupData, setStartupData] = useState([]);
  const [userId, setUserId] = useState(id);
  const [searchQuery, setSearchQuery] = useState(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setUserId(id);
  }, [id]);

  const handleLogout = () => {
    logout();
    setLoading(true);
    navigate("/");
    setLoading(false);
  };

  const fetchStartupUser = async (searchQuery) => {
    if (!userId) return;

    const response = await fetchWithAuth(
      `/Startup/get-user-startups?page=${page}&pagesize=3&userId=${userId}&search=${
        searchQuery || "all"
      }&status=1`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const data = await response.json();
    setStartupData(data.items || []);
  };

  const fetchStartupInvestor = async (searchQuery) => {
    if (!userId) return;

    const response = await fetchWithAuth(
      `/Startup/get-portfolio-startups?page=${page}&pagesize=3&phases=&phases=&employeeCounts=&search=${
        searchQuery || "all"
      }&userId=${userId}&search=${searchQuery || "all"}&status=1`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const data = await response.json();
    setStartupData(data.items || []);
  };

  useEffect(() => {
    if (role === "entrepreneur" || role === "Entrepreneur") fetchStartupUser();
    else if (role === "investor" || role === "Investor") fetchStartupInvestor();
  }, [userId, searchQuery]);

  const handleViewAllStartups = (role) => {
    if (role === "investor" || role === "Investor")
      navigate(`/investor-portfolio/${userId}`);
    else if (role === "entrepreneur" || role === "Entrepreneur")
      navigate(`/user-startups/${userId}`);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    
  };
  

  const handleSearchSubmit = () => {
    setPage(1); 
    const query = searchQuery.trim() === "" ? "all" : searchQuery; 
    if (role === "entrepreneur" || role === "Entrepreneur") fetchStartupUser(query);
    else if (role === "investor" || role === "Investor") fetchStartupInvestor(query);
  };


  return (
    <div className="w-full px-4 lg:w-4/12">
      <div className="shadow-three dark:bg-gray-dark mb-10 mt-12 rounded-sm bg-white p-6 dark:shadow-none lg:mt-0">
        <div className="flex items-center justify-between">
          <input
            type="text"
            onChange={handleSearchChange}
            placeholder="Search here..."
            className="border-stroke dark:text-body-color-dark dark:shadow-two mr-4 w-full rounded-sm border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-none transition-all duration-300 focus:border-primary dark:border-transparent dark:bg-[#2C303B] dark:focus:border-primary dark:focus:shadow-none"
          />
          <button
            aria-label="search button"
            className="flex h-[50px] w-full max-w-[50px] items-center justify-center rounded-sm bg-primary text-white"
            onClick={handleSearchSubmit}
          >
            <svg
              width="20"
              height="18"
              viewBox="0 0 20 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M19.4062 16.8125L13.9375 12.375C14.9375 11.0625 15.5 9.46875 15.5 7.78125C15.5 5.75 14.7188 3.875 13.2812 2.4375C10.3438 -0.5 5.5625 -0.5 2.59375 2.4375C1.1875 3.84375 0.40625 5.75 0.40625 7.75C0.40625 9.78125 1.1875 11.6562 2.625 13.0937C4.09375 14.5625 6.03125 15.3125 7.96875 15.3125C9.875 15.3125 11.75 14.5938 13.2188 13.1875L18.75 17.6562C18.8438 17.75 18.9688 17.7812 19.0938 17.7812C19.25 17.7812 19.4062 17.7188 19.5312 17.5938C19.6875 17.3438 19.6562 17 19.4062 16.8125ZM3.375 12.3438C2.15625 11.125 1.5 9.5 1.5 7.75C1.5 6 2.15625 4.40625 3.40625 3.1875C4.65625 1.9375 6.3125 1.3125 7.96875 1.3125C9.625 1.3125 11.2812 1.9375 12.5312 3.1875C13.75 4.40625 14.4375 6.03125 14.4375 7.75C14.4375 9.46875 13.7188 11.125 12.5 12.3438C10 14.8438 5.90625 14.8438 3.375 12.3438Z"
                fill="white"
              />
            </svg>
          </button>
        </div>
      </div>
      <div className="shadow-three dark:bg-gray-dark mb-10 rounded-sm bg-white dark:shadow-none">
        <div className="flex flex-row justify-between border-b border-gray-700 ">
          <h3 className=" border-opacity-10 px-8 py-4 text-lg font-semibold text-black dark:border-white dark:border-opacity-10 dark:text-white justify-between items-stretch">
            {role === "Investor" ? <div>Portfolio</div> : <div>Startups</div>}
          </h3>
          <div className="shadow-three dark:bg-gray-dark   w-auto rounded-sm  bg-white dark:shadow-none flex justify-center px-4 items-center">
            <button
              className="text-primary hover:underline"
              onClick={() => handleViewAllStartups(role)}
            >
              View All
            </button>
          </div>
        </div>
        {startupData?.map((startup) => (
          <li
            key={startup?.id}
            className="mb-6 ml-3 my-3 border-b border-body-color border-opacity-10 pb-6 dark:border-white dark:border-opacity-10 list-none"
          >
            <RelatedPost startup={startup} />
          </li>
        ))}
      </div>

      <div className="shadow-three dark:bg-gray-dark mb-10 w-auto rounded-sm h-16 bg-white dark:shadow-none flex justify-center items-center">
        <button className="text-primary hover:underline" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Svg3;
