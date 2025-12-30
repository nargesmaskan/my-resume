import { Link } from "react-router-dom";
import '../css/Header.css';
import { ThemeContext } from "./Themecontext";
import { useContext } from "react";
import  { FaSun } from 'react-icons/fa';
import { FaMoon } from 'react-icons/fa';
function Header(){
    const {theme , toggleTheme}=useContext(ThemeContext);
    return(
    <>
        <div className={` Header-container ${theme}`}>
            <div >
                <ul className="Header">
                    <li><Link to={'/'}>home</Link></li>
                    <li><Link to={'/About'}>about</Link></li>
                    <li><Link to={'/Resume'}>Resume</Link></li>
                    <li><Link to={'/Protfolio'}>portfolio </Link></li>
                    <li className="toggletheme" onClick={toggleTheme} style={{marginLeft:'700px', marginRight:'0' ,paddingRight:'0'}}>

                        {theme === 'dark'? <FaMoon size={20} color="white"/> : <FaSun size={20} color="white"/>}
                    </li>
                </ul>
            
            
            
            
        </div>
        </div>
       
    </>
    )
}
export default Header;