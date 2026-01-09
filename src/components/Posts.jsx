import { useState } from "react";
import Image from "../assets/family.png";
import { Link } from "react-router-dom";
import Like from "../assets/like.png"
import Dislike from "../assets/dislike.png"
import Eye from "../assets/eye.png"
const Posts = ({ records }) => {
  const itemsPerPage = 6;
  const [itemOffset, setItemOffset] = useState(0);
  const [query, setQuery] = useState("");
  const endOffset = itemOffset + itemsPerPage;
  // derive filtered records from the incoming `records` and the `query`
  const filteredRecords = Array.isArray(records)
    ? records.filter((post) =>
        post.title.toLowerCase().includes(query.toLowerCase())
      )
    : [];
  const currentItems = filteredRecords.slice(itemOffset, endOffset);
  // total kitny page ha hamary pass us ko divide kya ha recodes ma kitna data ha
  const pageCount = Math.max(
    1,
    Math.ceil(filteredRecords.length / itemsPerPage)
  );

  const currentPage = Math.floor(itemOffset / itemsPerPage) + 1;

  const handlePageClick = (pageNumber) => {
    const newOffset = (pageNumber - 1) * itemsPerPage;
    setItemOffset(newOffset);
  };

  const handlePrevious = () => {
    if (currentPage > 1) {
      handlePageClick(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < pageCount) {
      handlePageClick(currentPage + 1);
    }
  };

  const getPageNumbers = () => {
    const pages = [];
    for (let i = 1; i <= pageCount; i++) {
      pages.push(i);
    }
    return pages;
  };
  // for search functionality by title
  function handleSearch(event) {
    const value = event.target.value || "";
    setQuery(value);
    // whenever query changes, reset to first page
    setItemOffset(0);
  }
  // for enter key not not working
  const handlekeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
    }
  };
  return (
    <div>
          <div className="flex justify-center items-center font-serif  m-0 h-20"> 
        <div className='main relative'>
  <h2 className="first text-5xl -translate-x-1/2 -translate-y-1/2 absolute m-0">MortyAPI
</h2>
  <h2 className="second first text-5xl -translate-x-1/2 -translate-y-1/2 absolute m-0">MortyAPI
</h2>
</div>
    </div>
      {/* Search fuctionality*/}
      <label className="flex justify-center  my-4">
          
        <input
          className="bg-[#e4d7d7e5] max-sm:w-9/12  pl-3 text-lg rounded-xl outline-0 font-semibold text-[#2e58e4] hover:shadow-2xl h-11 w-1/2"
          type="text"
          placeholder="Search Title.."
          value={query}
          onChange={handleSearch}
          onKeyDown={handlekeyDown}
        />
      </label>
      <ul className="grid grid-cols-3  max-sm:grid-cols-1 max-xl:max-w-[70%] max-sm:max-w-[80%] max-xl:grid-cols-2 gap-5 max-w-[60%] m-auto">
        {currentItems.map((posts) => (
          <Link to={`/posts/${posts.id}`} key={posts.id}>
            <li className="p-4 hover:scale-[1.01] hover:bg-linear-to-br hover:transition-transform  hover:duration-500  duration-200 transition-all h-full grid gap-y-1 bg-linear-to-tr from-pink-300 to-blue-500 rounded-2xl">
              <img
                className="w-full h-52 max-sm:h-40 m-auto rounded-lg "
                src={Image}
                alt="error"
              />
              <div>
                <h2 className="font-semibold max-sm:text-base text-lg rounded-sm">
                  {posts.title}
                </h2>
              </div>

              <h3 className="font-semibold max-sm:text-base text-lg line-clamp-3 ">
                {posts.body}
              </h3>

              <div>
                <h4 className="font-semibold max-sm:text-base text-lg">
                  {posts.tags.join(", ")}
                </h4>
<div className="flex gap-x-3.5 items-center" >
<div className="relative w-fit">
                  <img className="w-12 max-w-fit " src={Like} alt="error" 
                  />
                    <h4 className="absolute top-0 text-white -right-2 ">{posts.reactions.likes}
                   </h4>
</div>
<div className="relative w-fit">
                  <img className="w-9 max-w-fit " src={Dislike} alt="error" 
                  />
                <h4 className="absolute -top-1.5 text-white -right-2.5">
                  {posts.reactions.dislikes}
                </h4>
</div>
<div className="relative w-fit">
                  <img className="w-9 max-w-fit " src={Eye} alt="error" 
                  />
                <h4 className="absolute -top-1.5 text-green-100 -right-3">
      {posts.views}
                </h4>
</div>
</div>

              </div>
            </li>
          </Link>
        ))}
      </ul>
      {/* Custom Pagination Buttons */}
      <div className="flex justify-center gap-3 max-sm:gap-2 py-8 flex-wrap">
        <button
          onClick={handlePrevious}
          disabled={currentPage === 1}
          className="px-4 py-2 max-sm:px-1 max-sm:text-sm max-sm:py-0.5 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>

        <div className="flex gap-2 flex-wrap justify-center">
          {getPageNumbers().map((pageNum) => (
            <button
              key={pageNum}
              onClick={() => handlePageClick(pageNum)}
              className={`px-3 max-sm:px-2 max-sm:py-1 py-2 max-sm:text-sm rounded-lg font-semibold ${
                currentPage === pageNum
                  ? "bg-amber-600 text-white border-2 border-amber-700"
                  : "bg-amber-200 text-black hover:bg-amber-300 border-2 border-amber-400"
              }`}
            >
              {pageNum}
            </button>
          ))}
        </div>

        <button
          onClick={handleNext}
          disabled={currentPage === pageCount}
          className="px-4 py-2 max-sm:px-1 max-sm:text-sm max-sm:py-0.5 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Posts;
