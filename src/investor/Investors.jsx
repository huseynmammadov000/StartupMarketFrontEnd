import { useEffect, useState } from "react";
import SectionTitle from "../common/SectionTitle";//
import { useFetchWithAuth } from "../utils/fetchWithAuth";//
import { useLoading } from "../../LoadingContext";//
import CustomPagination from "../common/CustomPagination";//
import SingleInvestor from "./SingleInvestor";

const Investors = () => {
  const [startupData, setStartupData] = useState([]);
  const [page, setPage] = useState(1);
  const [paginationMeta, setPaginationMeta] = useState({ totalPages: 1 });
  const { setLoading } = useLoading();

  const { fetchWithAuth } = useFetchWithAuth();
  useEffect(() => {
    setLoading(true);
    const fetchStartup = async () => {
      const response = await fetchWithAuth(
        `/User/get-all-investors?page=${page}&pagesize=10`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      setLoading(false);
      const data = await response.json();
      setStartupData(data.items || []);
      setPaginationMeta(data.meta);
    };
    fetchStartup();
  }, [page, setLoading]);
  const handlePageChange = ( value) => {
    setPage(value);
  };

  return (
    <section
      id="blog"
      className="bg-gray-light dark:bg-bg-color-dark py-16 md:py-20 lg:py-28"
    >
      <div className="container">
        <SectionTitle
          title="Our Latest Blogs"
          paragraph="There are many variations of passages of Lorem Ipsum available but the majority have suffered alteration in some form."
          center
        />

        <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 md:gap-x-6 lg:gap-x-8 xl:grid-cols-3">
          {startupData.map((startup) => (
            <div key={startup.id} className="w-full">
              <SingleInvestor investor={startup} />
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

export default Investors;
