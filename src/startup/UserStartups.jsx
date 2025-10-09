import { useEffect, useState } from "react";
import { useFetchWithAuth } from "../utils/fetchWithAuth";//
import { useLoading } from "../../LoadingContext";//
import { useParams } from "react-router-dom";//
import Select from "react-select";//
import SectionTitle from "../common/SectionTitle";//
import CustomPagination from "../common/CustomPagination";//
import SingleStartup from "./SingleStartup";//

const UserStartups = () => {
  const [startupData, setStartupData] = useState([]);
  const [page, setPage] = useState(1);
  const [paginationMeta, setPaginationMeta] = useState({ totalPages: 1 });
  const { setLoading } = useLoading();
  const [searchQuery, setSearchQuery] = useState(null);
  const [status, setStatus] = useState(2);
  const [isUser, setIsUser] = useState(false);
  const startupActive = [
    {
      id: 1,
      status: "all",
    },
    {
      id: 2,
      status: "active",
    },
    { id: 3, status: "deactive" },
  ];

  const { id } = useParams();
  console.log("user", id);
  const { fetchWithAuth } = useFetchWithAuth();

  useEffect(() => {
    const checkUser = async () => {
      const response = await fetchWithAuth(`/User/check-user?id=${id}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await response.json();

      setIsUser(data);
    };
    checkUser();
  }, [id]);

  const fetchStartup = async (searchQuery) => {
    const response = await fetchWithAuth(
      `/Startup/get-user-startups?page=${page}&pagesize=9&userId=${id}&search=${
        searchQuery || "all"
      }&status=${status}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const data = await response.json();
    setStartupData(data.items || []);
    setPaginationMeta(data.meta);
  };

  useEffect(() => {
    fetchStartup();
  }, [page, setLoading, id, status]);

  const handlePageChange = (value) => {
    setPage(value);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleSearchSubmit = () => {
    setPage(1);
    const query = searchQuery.trim() === "" ? "all" : searchQuery; 
    fetchStartup(query);
  };

  return (
    <section
      id="blog"
      className="bg-gray-light dark:bg-bg-color-dark py-16 md:py-20 lg:py-28"
    >
      <div className="container">
        <div className="flex flex-col  md:flex-row">
          {isUser && (
            <Select
              options={startupActive.map((startup) => ({
                value: startup.id,
                label: startup.status,
              }))}
              value={
                startupActive
                  .map((startup) => ({
                    value: startup.id,
                    label: startup.status,
                  }))
                  .find((option) => option.value === status) || null
              }
              // Seçili değeri al
              onChange={(selectedOption) => setStatus(selectedOption?.value)}
              placeholder="Select a status..."
              isSearchable
              menuPlacement="auto" // Uygun konumu otomatik seçsin
              menuPosition="absolute" // Dropdown tam input'un altına gelsin
              menuPortalTarget={document.body} // Menü body içinde açılır (overlay sorunu çözülür)
              styles={{
                menu: (provided) => ({
                  ...provided,
                  zIndex: 9999, // Dropdown'un üstte kalmasını sağlar
                  position: "absolute", // Tam input'un altında açılmasını sağlar
                }),
              }}
              className="max-w-[600px] w-full my-5 md:my-0 sm:w-[40%] md:w-[20%] lg:w-[13%]" // Responsive genişlik ayarları
              classNames={{
                control: () =>
                  "bg-[#f8f8f8] dark:bg-[#2C303B] border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white rounded-md px-4 py-2 transition-all duration-300 focus:border-[#4A6CF7] dark:focus:border-[#4A6CF7] shadow-none",
                menu: () =>
                  "bg-[#f8f8f8] dark:bg-[#2C303B] border border-gray-300 dark:border-gray-600 rounded-md shadow-md",
                singleValue: () => "text-gray-900 dark:text-white",
                option: () =>
                  "px-4 py-2 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-white",
                input: () => "text-gray-900 dark:text-white",
              }}
            />
          )}

          <SectionTitle
            title="Our Latest Blogs"
            paragraph="There are many variations of passages of Lorem Ipsum available but the majority have suffered alteration in some form."
            center
          />
          <div className="shadow-three dark:bg-gray-dark mb-32 mt-12 rounded-sm bg-white p-6 dark:shadow-none lg:mt-0 md:w-[30%] h-auto">
            <div className="flex items-center justify-between">
              <input
                type="text"
                placeholder="Search here..."
                className="border-stroke dark:text-body-color-dark dark:shadow-two mr-4 w-full rounded-sm border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-none transition-all duration-300 focus:border-primary dark:border-transparent dark:bg-[#2C303B] dark:focus:border-primary dark:focus:shadow-none"
                onChange={handleSearchChange}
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
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 md:gap-x-6 lg:gap-x-8 xl:grid-cols-3">
          {startupData.map((startup) => (
            <div key={startup.id} className="w-full">
              <SingleStartup startup={startup} />
            </div>
          ))}
        </div>
        <div>
          <CustomPagination
            page={page}
            count={paginationMeta?.totalPages}
            onChange={handlePageChange}
          />
        </div>
      </div>
    </section>
  );
};

export default UserStartups;
