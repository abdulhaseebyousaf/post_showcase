import { useState, useEffect, } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { isValidElement, createElement } from "react";
const Posts = ({ records }) => {
  const itemsPerPage = 6;
  const [query, setQuery] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();

  // Get page number from URL query param, default to 1
  const pageParam = parseInt(searchParams.get("page")) || 1;
  const [currentPage, setCurrentPage] = useState(pageParam);

  useEffect(() => {
    setSearchParams({ page: currentPage });
  }, [currentPage]);

  const handleSearch = (event) => {
    setQuery(event.target.value);
    setCurrentPage(1); // reset to first page on search
  };

  const handlekeyDown = (event) => {
    if (event.key === "Enter") event.preventDefault();
  };

  const filteredRecords = Array.isArray(records)
    ? records.filter((post) =>
        post.title.toLowerCase().includes(query.toLowerCase())
      )
    : [];
console.log(isValidElement(<p />));
console.log(isValidElement(createElement("p")));
  const pageCount = Math.max(
    1,
    Math.ceil(filteredRecords.length / itemsPerPage)
  );
  const itemOffset = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredRecords.slice(
    itemOffset,
    itemOffset + itemsPerPage
  );

  const getPageNumbers = () =>
    Array.from({ length: pageCount }, (_, i) => i + 1);

  const handlePageClick = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth"});
  };

  const handlePrevious = () =>
    currentPage > 1 && handlePageClick(currentPage - 1);
  const handleNext = () =>
    currentPage < pageCount && handlePageClick(currentPage + 1);

  // Icons
  const LikeIcon = ({ className }) =>(
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M2 21h4V9H2v12zm20-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L13 1 6.59 7.41C6.22 7.78 6 8.3 6 8.83V19c0 1.1.9 2 2 2h8c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z" />
    </svg>
  );
  const DislikeIcon = ({ className }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M22 3h-4v12h4V3zM2 14c0 1.1.9 2 2 2h6.31l-.95 4.57-.03.32c0 .41.17.79.44 1.06L11 23l6.41-6.41c.37-.37.59-.89.59-1.42V5c0-1.1-.9-2-2-2H8c-.83 0-1.54.5-1.84 1.22L3.14 11.27c-.09.23-.14.47-.14.73v-2z" />
    </svg>
  );
  const EyeIcon = ({ className }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 5c-7.633 0-11 7-11 7s3.367 7 11 7 11-7 11-7-3.367-7-11-7zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8z" />
    </svg>
  );
  return (
    <div className="px-4 py-6 max-w-[1200px] mx-auto">
        <div className="flex justify-center items-center font-serif w-auto m-0 h-20"> 
         <div className=' flex justify-center w-full relative'>
  <h2 className="first text-5xl max-sm:text-2xl  -translate-y-8 absolute w-auto m-0">Posts Management System
</h2>
  <h2 className="second first text-5xl w-auto max-sm:text-2xl -translate-y-8 absolute m-0">Posts Management System
</h2>
</div>
</div>
      {/* Search Bar */}
      <div className="flex justify-center mb-8">
        <input
          className="w-full sm:w-3/4 md:w-2/4 lg:w-1/2 px-4 py-3 rounded-xl outline-none font-semibold text-lg text-gray-800 placeholder:text-gray-400 bg-white border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 shadow-md transition"
          type="text"
          placeholder="Search Title..."
          value={query}
          onChange={handleSearch}
          onKeyDown={handlekeyDown}
        />
      </div>

      {/* Posts Grid */}
      <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {currentItems.map((post) => {
          const keywords = `${post.title} ${post.body}`
            .split(" ")
            .slice(0, 3)
            .join("-");
          const imageUrl =  `https://picsum.photos/seed/${keywords}/600/400`;
          return (
            <Link key={post.id} to={`/posts/${post.id}`}>
              <li className="bg-white rounded-2xl hover:scale-[1.01] shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col h-full border border-gray-200">
                <img
                  className="w-full h-52 sm:h-48 md:h-56 object-cover"
                  src={imageUrl}
                  alt={post.title}
                  loading="eager"
                />
                <div className="p-5 flex flex-col flex-1">
                  <h2 className="text-xl uppercase md:text-2xl font-bold mb-3 text-gray-900 line-clamp-2">
                    {post.title}
                  </h2>
                  <p className="text-gray-700 text-sm md:text-base mb-3 line-clamp-3">
                    {post.body}
                  </p>
                  <p className="text-gray-500 italic text-sm mb-3">
                    {post.tags.join(", ")}
                  </p>
                  <div className="flex gap-5 items-center mt-auto">
                    <div className="flex items-center gap-1 text-gray-900">
                      <LikeIcon className="w-5 h-5 text-red-500" />
                      <span className="text-sm">{post.reactions.likes}</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-900">
                      <DislikeIcon className="w-5 h-5 text-blue-500" />
                      <span className="text-sm">{post.reactions.dislikes}</span>
                    </div>
                    <div className="flex items-center gap-1 text-green-600">
                      <EyeIcon className="w-5 h-5" />
                      <span className="text-sm">{post.views}</span>
                    </div>
                  </div>
                </div>
              </li>
            </Link>
          );
        })}
      </ul>

      {/* Pagination */}
      <div className="flex justify-center items-center gap-3 flex-wrap py-8">
        <button
          onClick={handlePrevious}
          disabled={currentPage === 1}
          className="px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>

        {getPageNumbers().map((num) => (
          <button
            key={num}
            onClick={() => handlePageClick(num)}
            className={`px-3 py-1 rounded-md font-semibold ${
              currentPage === num
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-800 hover:bg-gray-300"
            }`}
          >
            {num}
          </button>
        ))}

        <button
          onClick={handleNext}
          disabled={currentPage === pageCount}
          className="px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Posts;
