import { motion } from "framer-motion";
import Header from "./Header";
import '../css/Aboutme.css';
import AboutMeImage from '../IMAGE/aboutme.png';

function Aboutme() {
  return (
    <>
      <Header />
      <div className="About-container">
        <motion.div
        className="about-header"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
<h1>About Me</h1>
        </motion.div>

        <div className="about-wrapper">
          <motion.div
            className="About-p"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2 }}
          >
            <p>Hi, I'm Narges Korani Maskan — a passionate Front-End Developer from Iran, currently studying at Islamic Azad University, Tehran West Branch, with a final GPA of 19.71.</p>
            <p>I've completed several courses in HTML, CSS, Bootstrap, and React.js, and I'm building a career in front-end development with the goal of working internationally.</p>
            <p>My main focus is on the intersection of design and development — where creativity meets user experience. I enjoy crafting responsive and interactive interfaces that not only function well but also feel intuitive and engaging.</p>
            <p>I'm currently exploring Next.js and sharpening my design skills with Figma to elevate both the aesthetic and technical aspects of my work. I speak English fluently (C1 level) and I’m constantly expanding my knowledge through deep study and hands-on practice in this ever-evolving field.</p>
            <p>I’m highly creative, a strong team player, and deeply interested in continuous learning. In my free time, I enjoy watching movies, working out, and reading — all of which help me stay energized, inspired, and focused.</p>
          </motion.div>

          <motion.div
            className="about-img"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.4 }}
            whileHover={{ scale: 1.05 }}
          >
            <img src={AboutMeImage} alt="about me" className="about-img" />
          </motion.div>
        </div>
      </div>
    </>
  );
}

export default Aboutme;