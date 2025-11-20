import React, { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./navbar.module.css";
import logo from "./Logo.jpg";
import { FaFacebookSquare, FaInstagramSquare, FaYoutubeSquare } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
import { useNavigate } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";


const Navbar = () => {
  const { loginWithRedirect, isAuthenticated, logout, user } = useAuth0();
  const navigate = useNavigate();
  const [showMediaIcons, setShowMediaIcons] = useState(false);

  let pathURL = process.env.REACT_APP_MAIN_URL;

  const dropdownHandler = (e) => {
    console.log(e.target.value);
    console.log("event", e.target.value);
    if (e.target.value === "dashboard") {
      navigate("/admin");
    }

    if (e.target.value === "My Subscription") {
      window.location.replace(`${pathURL}/subscription`, { replace: true });
    }
  };

  return (
    <>
      <nav className={styles["main-nav"]}>
        {/* <div className={styles["logo"]}>
          <img src={logo} alt="Logo" />
        </div> */}

        <div className={showMediaIcons ? styles["menu-link mobile-menu-link"] : styles["menu-link"]}>
          <ul>
            <li>
              <a  onClick={() => window.location.replace(pathURL, { replace: true })} style={{ textDecoration: "none",cursor:"pointer", color: window.location.pathname === '/home' ? "#08da8d" : "" }}>Home</a>
            </li>
            <li>
              <a onClick={() => window.location.replace(`${pathURL}/Weather`, { replace: true })} style={{ textDecoration: "none",cursor:"pointer", color: window.location.pathname === '/Weather' ? "#08da8d" : "" }}>Weather</a>
            </li>
            <li>
              <a onClick={() => window.location.replace(`${pathURL}/Info`, { replace: true })} style={{ textDecoration: "none",cursor:"pointer", color: window.location.pathname === '/Info' ? "#08da8d" : "" }}>Agro Info</a>
            </li>
            
            <li>
              <Link to="/analytical-report" style={{ textDecoration: "none", color: window.location.pathname === '/analytical-report' ? "#08da8d" : "" }}>Get Cultivation Report
              </Link>
            </li>

            <li>
              <a style={{ textDecoration: "none", cursor: "pointer", color: window.location.pathname === '/About' ? "#08da8d" : "" }} onClick={() => window.location.replace(`${pathURL}/About`, { replace: true })}>About us</a>
            </li>
            <li>
              <a href="/home" style={{ textDecoration: "none",cursor:"pointer", color: window.location.pathname === '/' ? "#08da8d" : "", cursor: "pointer" }}>Premium</a>
            </li> 

            {isAuthenticated ? <li>
              <select
                name="My Subscriptions"
                id="dashboard"
                className="bg-black text-white border border-white-600 rounded px-0 py-2  rounded-4px rounded-full cursor-pointer"
                onChange={(e) => dropdownHandler(e)}
              >
                <option style={{ backgroundColor: 'black', color: 'white',fontFamily:'Times New Roman'  }} value="" >
                  Subscriptions
                </option>
                <option style={{ backgroundColor: 'black', color: 'white',fontFamily:'Times New Roman' }} value="My Subscription">
                  My Subscriptions
                </option>
                {user && user.email === "admin@gmail.com" ? (
                  <option style={{ backgroundColor: 'black', color: 'white',fontFamily:'Times New Roman' }} value="dashboard">
                    Admin Page
                  </option>
                ) : null}
              </select>
            </li> : null}
          </ul>
        </div>

        <div className={styles["social-media"]}>
          <ul className={styles["user"]}>
            {isAuthenticated && (
              <li>
                <p> {user.name} </p>
              </li>
            )}
            &nbsp;
            {isAuthenticated ? (
              <li>
                <button className={styles["log"]} style={{ marginRight: 20 }} onClick={() => logout({ returnTo:"/" })}>
                  Log Out
                </button>
              </li>
            ) : (
              <li>
                <button className={styles["log"]} style={{ marginRight: 10 }} onClick={() => loginWithRedirect()}>User Login</button>
              </li>
            )}

            <li>
              <button className={styles["log"]} style={{ marginRight: 20 }} onClick={() => loginWithRedirect()}>Admin Login</button>
            </li>
          </ul>

          <div className={styles["hamburger-menu"]}>
            <a href="#" onClick={() => setShowMediaIcons(!showMediaIcons)}>
              <GiHamburgerMenu />
            </a>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
