
import '../App.css'
import { useNavigate } from "react-router-dom";
import { FaBars } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
import Search from './search';
import { useState } from 'react';
function Headers({task}) {
    const [showSearch, setShowSearch] = useState(false);
    const navigate = useNavigate(); 
    const navigation = function() {
        navigate("/");
    }
    return (
        <div className='header'>
            <div className='header-left'>
                <button className='options'>
                <FaBars className='icon-ham'/>
                </button>
                <p className='think-text'>Think to do</p>
            </div>
            <div className="header-right">
                <button className='alert' onClick={() => {setShowSearch(!showSearch)
                    } }>
                  <FaSearch className='icon-search'/>
                </button>

                {showSearch && (
                    <div className="search-overlay">
                        <div className="search-box">
                        <Search task={task}/>
                        <button className="close-search" onClick={() => setShowSearch(false)}>
                            Hủy
                        </button>
                        </div>
                    </div>
                    )}

                <div className='img' onClick={() => navigation()}>
                    <img  className = 'img-user' src="../images.jpg" alt="ảnh user" />
                </div>
            </div>
        </div>
    )
}

export default Headers










