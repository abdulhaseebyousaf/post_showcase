import { useEffect, useState } from "react";
import "./index.css";
import { Route, Routes } from "react-router-dom";
import Posts from "../src/components/Posts";
import Home from "../src/components/Home";
import PostDetails from "../src/components/PostDetails";
import { useScroll, useSpring, motion } from 'framer-motion';
function App() {
  const [records, setRecords] = useState([]);
  useEffect(() => {
    fetch("https://dummyjson.com/posts")
      .then((response) => response.json())
      .then((data) => setRecords(data.posts))
      .catch((err) => console.log(err));
  }, []);
 const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });
  return (
    <>
     <motion.div
        style={{
          scaleX,
          transformOrigin: 'left',
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '5px',
          backgroundColor: 'red',
          zIndex: 1000
        }}
      />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/posts" element={<Posts records={records} setRecords={setRecords} />} />
        <Route path='/posts/:id' element={<PostDetails records={records} setRecords={setRecords} />} />
      </Routes>
    </>
  );
}

export default App;
