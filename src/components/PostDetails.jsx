import React from "react";
import { useParams, useNavigate } from "react-router-dom";

/* ICONS */
const LikeIcon = ({ size }) => (
  <svg className={size} fill="currentColor" viewBox="0 0 24 24">
    <path d="M2 21h4V9H2v12zm20-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L13 1 6.59 7.41C6.22 7.78 6 8.3 6 8.83V19c0 1.1.9 2 2 2h8c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/>
  </svg>
);

const DislikeIcon = ({ size }) => (
  <svg className={size} fill="currentColor" viewBox="0 0 24 24">
    <path d="M22 3h-4v12h4V3zM2 14c0 1.1.9 2 2 2h6.31l-.95 4.57-.03.32c0 .41.17.79.44 1.06L11 23l6.41-6.41c.37-.37.59-.89.59-1.42V5c0-1.1-.9-2-2-2H8c-.83 0-1.54.5-1.84 1.22L3.14 11.27c-.09.23-.14.47-.14.73v-2z"/>
  </svg>
);

const ViewIcon = ({ size }) => (
  <svg className={size} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 5c-7.633 0-11 7-11 7s3.367 7 11 7 11-7 11-7-3.367-7-11-7zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8z"/>
  </svg>
);

function PostDetails({ records }) {
  const { id } = useParams();
  const navigate = useNavigate(); // <-- added navigate

  if (!records || records.length === 0) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  const post = records.find((p) => p.id === parseInt(id));
  if (!post) return <div className="min-h-screen flex items-center justify-center">Post not found</div>;

  const keywords = `${post.title} ${post.body}`.split(" ").slice(0, 3).join("-");
  const imageUrl = `https://picsum.photos/seed/${keywords}/1200/600`;

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-6xl bg-white rounded-2xl max-sm:rounded-sm shadow-2xl overflow-hidden hover:shadow-3xl transition-shadow duration-300">

        {/* IMAGE */}
        <div className="relative uppercase h-56 sm:h-64 md:h-80 lg:h-96">
          <img src={imageUrl} alt={post.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">

          {/* Title */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 break-words whitespace-normal">
            {post.title}
          </h2>

          {/* Body */}
          <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed break-words whitespace-normal">
            {post.body}
          </p>

          {/* Tags and Icons */}
          <div className="flex items-center max-sm:flex-col max-sm:items-start max-sm:gap-6 justify-between" >
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag, index) => (
                <span
                  key={index}
                  className="text-xs sm:text-sm md:text-base italic text-gray-600 bg-gray-200 px-3 py-1 rounded-full"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <div className="flex gap-10  max-md:gap-4 items-center text-gray-700 ">
              <div className="flex items-center gap-2">
                <LikeIcon size="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-green-500" />
                <span className="text-sm sm:text-base md:text-lg font-medium">{post.reactions.likes}</span>
              </div>
              <div className="flex items-center gap-2">
                <DislikeIcon size="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-red-500" />
                <span className="text-sm sm:text-base md:text-lg font-medium">{post.reactions.dislikes}</span>
              </div>
              <div className="flex items-center gap-2">
                <ViewIcon size="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-blue-500" />
                <span className="text-sm sm:text-base md:text-lg font-medium">{post.views}</span>
              </div>
            </div>
          </div>

          {/* Back Button */}
          <div className="pt-4 ">
            <button
              onClick={() => navigate(-1)} // <-- go back in history
              className="bg-green-900 text-white px-8 py-3 rounded-xl text-sm sm:text-base md:text-lg font-semibold shadow-lg hover:scale-105 transition-transform cursor-pointer duration-200 hover:bg-green-700"
            >
              Back
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default PostDetails;
