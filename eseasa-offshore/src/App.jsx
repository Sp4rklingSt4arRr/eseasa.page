import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import NewsSidebar from "./components/NewsSidebar";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Jobs from "./pages/Jobs";
import News from "./pages/News";
import Contact from "./pages/Contact";
import Location from "./pages/Location";

function AnimatedRoutes() {
  const location = useLocation();

  const pageVariants = {
    initial: {
      opacity: 0,
      scale: 0.95,
      y: 20,
      filter: "blur(10px)",
    },
    animate: {
      opacity: 1,
      scale: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.6,
        ease: [0.25, 0.8, 0.25, 1],
      },
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      y: -20,
      filter: "blur(10px)",
      transition: {
        duration: 0.5,
        ease: [0.25, 0.8, 0.25, 1],
      },
    },
  };

  return (
    <div className="main-layout">
      <div className="content-area">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
                  <Home />
                </motion.div>
              }
            />
            <Route
              path="/about"
              element={
                <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
                  <About />
                </motion.div>
              }
            />
            <Route
              path="/services"
              element={
                <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
                  <Services />
                </motion.div>
              }
            />
            <Route
              path="/jobs"
              element={
                <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
                  <Jobs />
                </motion.div>
              }
            />
            <Route
              path="/news"
              element={
                <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
                  <News />
                </motion.div>
              }
            />
            <Route
              path="/contact"
              element={
                <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
                  <Contact />
                </motion.div>
              }
            />
            <Route
              path="/location"
              element={
                <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
                  <Location />
                </motion.div>
              }
            />
          </Routes>
        </AnimatePresence>
      </div>
      <NewsSidebar />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <AnimatedRoutes />
      <Footer />
    </BrowserRouter>
  );
}