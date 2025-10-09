import { useEffect, useState } from "react";
import SectionTitle from "../common/SectionTitle";//
import { useFetchWithAuth } from "../utils/fetchWithAuth";//
import { useLoading } from "../../LoadingContext";//
import CustomPagination from "../common/CustomPagination";//
import SingleStartup from "../startup/SingleStartup";//

const Radar = () => {
  const [startupData, setStartupData] = useState([]);
  const [page, setPage] = useState(1);
  const [paginationMeta, setPaginationMeta] = useState({ totalPages: 1 });
  const { setLoading } = useLoading();
  const [categoryStartupPhase, setCategoryStartupPhase] = useState([]);
  const [categoryStartupSector, setCategoryStartupSector] = useState([]);
  const [categoryStartupEmployeeCount, setCategoryStartupEmployeeCount] =
    useState([]);

  const [selectedPhases, setSelectedPhases] = useState([]);
  const [selectedSectors, setSelectedSectors] = useState([]);
  const [selectedEmployeeCounts, setSelectedEmployeeCounts] = useState([]);
 

  const [searchQuery, setSearchQuery] = useState(null);

  const { fetchWithAuth } = useFetchWithAuth();
  const fetchStartups = async (searchQuery) => {
    setLoading(true);

    const phaseQuery = selectedPhases.map(encodeURIComponent).join(",");
    const sectorQuery = selectedSectors.map(encodeURIComponent).join(",");
    const employeeCountQuery = selectedEmployeeCounts
      .map(encodeURIComponent)
      .join(",");

    try {
      const response = await fetchWithAuth(
        `/Startup/get-radar-startups?page=${page}&pagesize=9&phases=${phaseQuery}&sectors=${sectorQuery}&employeeCounts=${employeeCountQuery}&search=${
          searchQuery || "all"
        }`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch startup data");
      }

      const data = await response.json();
      setStartupData(data.items || []);
      setPaginationMeta(data.meta);
    } catch (error) {
      console.error("Error fetching startup data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchCategories = async () => {
      const response = await fetchWithAuth(
        `/CategoryStartupPhase/get-all-category-startup-phase
        `,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      const data = await response.json();
      setCategoryStartupPhase(data);

      const response2 = await fetchWithAuth(
        `/CategoryStartupSector/get-all-category-startup-sector
        `,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      const data2 = await response2.json();
      setCategoryStartupSector(data2);

      const response3 = await fetchWithAuth(
        `/CategoryStartupEmployeeCount/get-all-category-startup-employee-count
        `,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      const data3 = await response3.json();
      setCategoryStartupEmployeeCount(data3);
    };

    fetchCategories();
  }, []);
  const handlePageChange = (value) => {
    console.log("Value:", value);
    setPage(value);
  };

  useEffect(() => {
    fetchStartups();
  }, [selectedEmployeeCounts, selectedPhases, selectedSectors, page]);

  const handleCheckboxChange = (categoryType, id) => {
    let updatedValues;

    switch (categoryType) {
      case "StartupPhases":
        updatedValues = selectedPhases.includes(id)
          ? selectedPhases.filter((value) => value !== id)
          : [...selectedPhases, id];
        setSelectedPhases(updatedValues);
        break;
      case "StartupSectors":
        updatedValues = selectedSectors.includes(id)
          ? selectedSectors.filter((value) => value !== id)
          : [...selectedSectors, id];
        setSelectedSectors(updatedValues);
        break;
      case "StartupEmployeeCount":
        updatedValues = selectedEmployeeCounts.includes(id)
          ? selectedEmployeeCounts.filter((value) => value !== id)
          : [...selectedEmployeeCounts, id];
        setSelectedEmployeeCounts(updatedValues);
        break;
      default:
        break;
    }

    console.log("Selected Phases:", selectedPhases);
    console.log("Selected Sectors:", selectedSectors);
    console.log("Selected Employee Counts:", selectedEmployeeCounts);

  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    
  };
  

  const handleSearchSubmit = () => {
    setPage(1); 
    const query = searchQuery.trim() === "" ? "all" : searchQuery; // Boşsa    
    fetchStartups(query);
  };

  const handleRemoveRadar = async (id) => {
    setLoading(true);
    const response = await fetchWithAuth(
      `/Radar/remove-startup-to-radar?startupId=${id}`,
      {
        method: "DELETE",
      }
    );
    setLoading(false);
  
    if (response.ok) {
      fetchStartups(); // Güncellenmiş listeyi tekrar çek
    }
  };
  
  
  return (
    <section
      id="blog"
      className="bg-gray-light dark:bg-bg-color-dark py-16 md:py-20 lg:py-28"
    >
      <div className="container">
        <div className="flex flex-col md:flex-row">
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

        <div className="flex flex-col md:flex-row gap-8">
          {/* Küçük Kategori Bölümü (Sola Kaydırıldı) */}
          <div className="w-full md:w-1/6 md:-ml-20 mr-20">
            <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-md shadow">
              {/* Startup Phases */}
              <div className="mb-6">
                <h2 className="text-lg font-semibold mb-2">Startup Phases</h2>
                <ul className="max-h-64 overflow-y-auto space-y-2">
                  {categoryStartupPhase?.map((category) => (
                    <div
                      key={category.id}
                      className="flex items-center space-x-2"
                    >
                      <input
                        type="checkbox"
                        id={`phase-${category.id}`}
                        className="form-checkbox h-5 w-5 text-blue-600"
                        onChange={() =>
                          handleCheckboxChange(
                            "StartupPhases",
                            category.phaseName
                          )
                        }
                      />
                      <label
                        htmlFor={`phase-${category.id}`}
                        className="text-gray-700 dark:text-gray-400 font-bold"
                      >
                        {category.phaseName}
                      </label>
                    </div>
                  ))}
                </ul>
              </div>
            </div>
            {/* Startup Sectors */}
            <div className="bg-gray-100 mt-5 dark:bg-gray-800 p-4 rounded-md shadow">
              <div className="mb-6">
                <h2 className="text-lg font-semibold mb-2">Startup Sectors</h2>
                <ul className="max-h-64 overflow-y-auto space-y-2">
                  {categoryStartupSector?.map((category) => (
                    <div
                      key={category.id}
                      className="flex items-center space-x-2"
                    >
                      <input
                        type="checkbox"
                        id={`sector-${category.id}`}
                        className="form-checkbox h-5 w-5 text-blue-600"
                        onChange={() =>
                          handleCheckboxChange(
                            "StartupSectors",
                            category.sectorName
                          )
                        }
                      />
                      <label
                        htmlFor={`sector-${category.id}`}
                        className="text-gray-700 dark:text-gray-400 font-bold"
                      >
                        {category.sectorName}
                      </label>
                    </div>
                  ))}
                </ul>
              </div>
            </div>

            {/* Startup Employee Count */}
            <div className="bg-gray-100 mt-5 dark:bg-gray-800 p-4 rounded-md shadow">
              <div>
                <h2 className="text-lg font-semibold mb-2">
                  Startup Employee Count
                </h2>
                <ul className="max-h-64 overflow-y-auto space-y-2">
                  {categoryStartupEmployeeCount?.map((category) => (
                    <div
                      key={category.id}
                      className="flex items-center space-x-2"
                    >
                      <input
                        type="checkbox"
                        id={`range-${category.id}`}
                        className="form-checkbox h-5 w-5 text-blue-600"
                        onChange={() =>
                          handleCheckboxChange(
                            "StartupEmployeeCount",
                            category.range
                          )
                        }
                      />
                      <label
                        htmlFor={`range-${category.id}`}
                        className="text-gray-700 dark:text-gray-400 font-bold"
                      >
                        {category.range}
                      </label>
                    </div>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Büyük Startup Listesi (Daha Fazla Boşluk Eklendi) */}
          <div className="w-full md:w-5/6">
            <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {startupData.map((startup) => (
                <div key={startup.id} className="w-full">
                  <SingleStartup startup={startup} isRadar={true} handleRemoveRadar={handleRemoveRadar} />
                </div>
              ))}
            </div>
          </div>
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

export default Radar;
