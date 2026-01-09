import React from 'react'
import { Link, useParams } from 'react-router-dom'
import Image from "../assets/family.png";
import Like from "../assets/like.png"
import Dislike from "../assets/dislike.png"
import Eye from "../assets/eye.png"
function PostDetails({records}) {
 const { id } = useParams() 
    const posts = records.find((post) => post.id === parseInt(id));
console.log(posts)
    return (
    <div>

        {posts ? (
            <div className='h-lvh mx-4 flex'>
            <li className="max-w-sm max-lg:max-max-w-1/2  grid max-h-auto justify-center  m-auto p-6  rounded-2xl   hover:scale-[1.01] hover:bg-linear-to-br hover:transition-transform  hover:duration-500  duration-200 transition-all  gap-y-1 bg-linear-to-tr from-pink-300 to-blue-500">
                <img className="w-full max-sm:h-40 h-44 m-auto rounded-lg" src={Image}
                    alt="error" />
                <h2 className="font-semibold max-sm:text-base text-lg rounded-sm ">
 {posts.title}
                </h2>
                <h3 className="font-semibold text-lg max-sm:text-base  max-lg:overflow-y-scroll max-sm:h-40">
 {posts.body}
                </h3>
                <div>
                    <h4 className="font-semibold max-sm:text-base text-lg">
{posts.tags.join(", ")}
                    </h4>
                </div>
                {/* yahan sy change krna ha  */}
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
        <Link to="/posts"> 
        <button  className="bg-green-950 text-white text-lg hover:bg-amber-600 hover:scale-105 cursor-pointer rounded-sm py-1 px-2  " type="button">
            Back
        </button>
        </Link> 
            </li>
            </div>
        ) : (
                <h2 className="text-2xl cursor-pointer font-bold">Post not found</h2>
        )}
    </div>
  )
}

export default PostDetails