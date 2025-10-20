import { useEffect, useState } from "react";
import SectionTitle from "../common/SectionTitle"; //
import { useFetchWithAuth } from "../utils/fetchWithAuth"; //
import SingleStartup from "./SingleStartup"; //
import { useLoading } from "../../LoadingContext"; //
import CustomPagination from "../common/CustomPagination"; //
import { useNavigate } from "react-router-dom";

const HomeStartups = () => {
  const [startupData, setStartupData] = useState([]);
  const [page, setPage] = useState(1);
  const [paginationMeta, setPaginationMeta] = useState({ totalPages: 1 });
  const { setLoading } = useLoading();
  const navigate = useNavigate();

  const { fetchWithAuth } = useFetchWithAuth();
  const fetchStartups = async () => {
    setLoading(true);

    try {
      const response = await fetchWithAuth(`/Startup/get-home-startups `, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch startup data");
      }

      const data = await response.json();
      setStartupData(data);
    } catch (error) {
      console.error("Error fetching startup data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStartups();
  }, []);

  return (
    <section
      id="blog"
      className="bg-gray-light dark:bg-bg-color-dark py-16 md:py-20 lg:py-28"
    >
      <div className="container">
        <div className="flex flex-col items-center text-center">
          <SectionTitle
            title="Last Startups"
            paragraph="Create your own startup and join us"
            center
          />

          <button
            className="text-primary hover:underline -mt-16 mb-10"
            onClick={() => navigate("/startups")}
          >
            View All
          </button>
        </div>

        <div className="flex flex-col md:flex-row  gap-8">
          <div className="w-full md:w-5/6">
            <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2 lg:grid-cols-3 ">
              {startupData.map((startup) => (
                <div key={startup.id} className="w-full lg:ml-32">
                  <SingleStartup startup={startup} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeStartups;
