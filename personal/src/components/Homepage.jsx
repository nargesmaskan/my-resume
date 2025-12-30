import Header from "./Header";
import '../css/Homepage.css';
import { useNavigate } from "react-router-dom";

function Homepage() {
    const navigate = useNavigate();
    const handleResume = () => {
        navigate('/Resume');
    };

    return (
        <>
            <Header />
            <div className="Homepage-bg"></div>
            <div className="Stars-layer"></div>

            <div className="homepage-wrapper">
                <div className="Homepage-title">
                    <h1 className="title">Narges Kourany Maskan</h1>
                    <h2 className="job typing">Frontend Developer</h2>
                    <button onClick={handleResume} className="home-button">Resume</button>
                    <button className="home-button">Portfolio</button>
                </div>
            </div>
        </>
    );
}

export default Homepage;