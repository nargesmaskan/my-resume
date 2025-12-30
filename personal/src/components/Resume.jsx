import Header from "./Header";
import '../css/Resume.css';
import { FaHtml5, FaCss3Alt, FaJs, FaReact } from "react-icons/fa";
import { SiNextdotjs, SiFigma, SiAdobephotoshop } from "react-icons/si";
import { Gauge } from '@mui/x-charts/Gauge';
import { ThemeContext } from "./Themecontext";
import { useContext } from "react";
function Resume() {
    const skills = [
        { icon: <FaHtml5 color="#e34c26" size={40} />, title: "HTML & CSS", value: 100, buttonLabel: "Advanced" },
        { icon: <FaJs color="#f0db4f" size={40} />, title: "JavaScript", value: 80, buttonLabel: "Advanced" },
        { icon: <FaReact color="#61DBFB" size={40} />, title: "React", value: 90, buttonLabel: "Advanced" },
        { icon: <SiNextdotjs color="#000" size={40} />, title: "Next.js", value: 30, buttonLabel: "Currently Learning" },
        { icon: <SiFigma className="icons" color="#F24E1E" size={40} />, title: "Figma", value: 50, buttonLabel: "Intermediate" },
        { icon: <SiAdobephotoshop color="#31A8FF" size={40} />, title: "Photoshop", value: 60, buttonLabel: "Intermediate" },
    ];
    const {theme }=useContext(ThemeContext);

    return (
        <>
            <Header />
            <div className="Resume-wrapper">
                <div className={`Resume-bg ${theme}`}>
                    <div className="resume-cards">
                        {skills.map((skill, index) => (
                            <div className={`resume-card ${theme}`} key={index}
                            style={{"--i":index}}>
                                <div className="header-container">
                                    {skill.icon}
                                    <h2>{skill.title}</h2>
                                </div>
                                <Gauge
                                    value={skill.value}
                                    startAngle={0}
                                    endAngle={360}
                                    innerRadius="80%"
                                    outerRadius="100%"
                                    style={{width:'100px',margin:'0 auto'}}
                                />
                                <button className={skill.buttonLabel === "Currently Learning" ? "learning" : "advanced"}>
                                    {skill.buttonLabel}
                                </button>
                            </div>
                        ))}
                        
                        <div className="language-container">
                            <h3>GB</h3>
                            <h2>English</h2>
                            <p> ENglish-c1</p>
                        </div>
                        <div className="language-container">
                            <h3>FA</h3>
                            <h2>Farsi</h2>
                            <p> Persian-Native Language</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Resume;
