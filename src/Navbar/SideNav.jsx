import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import HomeIcon from "@mui/icons-material/Home";
import PostAddIcon from '@mui/icons-material/PostAdd';
import { useNavigate } from "react-router-dom";
import Button from "@mui/material/Button";
export default function Navbar({ search, setSearch }) {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate()
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const logout = () => {
    localStorage.removeItem("googleToken");
    navigate('/')
  }

  return (
    <>
      <nav
        className={`navbar navbar-expand-sm fixed-top ${scrolled? 'bg-dark' : 'bg-light'} ${
          scrolled ? "nav-scrolled" : "nav-top"
         
        }`}
        style={{boxShadow : `0px 0px 3px black`}}
      >
        <div className="container-fluid p-2">
          {/* Brand */}
           <img src="/movielogo.png" alt="logoImage" style={{width : `60px` , height : `60px`}}/>
          <h1
            className={`navbar-brand fw-bold ${
              scrolled ? "brand-light" : "brand-dark"
            } mx-3`}
            style={{ cursor: "pointer", flexGrow: 300 }}
          >
            Film Ride
          </h1>
          
          {/* Mobile Toggle */}
          <Button
          variant="contained"
          color='primary'
            className="navbar-toggler custom-toggle"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span
              className={`navbar-toggler-icon ${
                scrolled ? "toggle-light" : "toggle-dark"
              }`}
            ></span>
          </Button>


          {/* Links + Search */}
          <div className="collapse navbar-collapse  mx-lg-4 mx-md-4 mx-sm-4" id="navbarNav">
            <ul className="navbar-nav   me-auto mb-2  mb-lg-0">
<li className="nav-item">
  <Link
    className={`nav-link custom-link d-inline-flex align-items-center gap-2 ${
      scrolled ? "text-light" : "text-dark"
    }`}
    to="/"
  >
    <HomeIcon sx={{ fontSize: 30 }} />
    <span className="fw-semibold fs-5">Home</span>
  </Link>
</li>

<li className="nav-item">
  <Link
    className={`nav-link custom-link d-inline-flex align-items-center gap-2 ${
      scrolled ? "text-light" : "text-dark"
    }`}
    to="/storecard"
  >
    <PostAddIcon sx={{ fontSize: 30 }} />
    <span className="fw-semibold fs-5">Summary</span>
  </Link>
</li>


            </ul>
             {localStorage.getItem('googleToken') ? <Button variant="contained" color="error" onClick={logout} className="btn btn-danger mx-3 mx-sm-2">LogOut</Button> : <Button variant="contained" color="primary" onClick={() => navigate('/login')} className="btn btn-primary mx-3 mx-sm-2">Login</Button>}
          </div>

        </div>
      </nav>

      {/* INTERNAL CSS */}
      <style>{`
        /* Navbar Background */
        .nav-top {
          background: #262d35ff;
          transition: all 0.4s ease;
        }
        .nav-scrolled {
          background: #ffffff;
          box-shadow: 0 4px 12px rgba(0,0,0,0.2);
          transition: all 0.4s ease;
        }


        /* Brand text */
        .brand-light { color: white; transition: 0.4s; font-size: 26px; }
        .brand-dark { color: black; transition: 0.4s; font-size: 26px; }

        /* Toggle Icon Colors */
        .toggle-light {
          filter: invert(100%);
          transition: 0.4s;
        }
        .toggle-dark {
          filter: invert(0%);
          transition: 0.4s;
        }

        /* Nav Links */
        .custom-link {
          position: relative;
          font-size: 18px;
          padding: 8px 14px;
          transition: color 0.3s ease;
        }

        .nav-top .custom-link {
          color: white;
        }
        .nav-scrolled .custom-link {
          color: black;
        }

        /* Underline Hover Animation */
        .custom-link::after {
          content: "";
          position: absolute;
          width: 0%;
          height: 2px;
          left: 0;
          bottom: 0;
          background: #0d6efd;
          transition: width 0.3s ease;
        }
        .custom-link:hover::after {
          width: 100%;
        }
        .custom-link:hover {
          transform: translateY(-2px);
        }

        /* Search Box */
        .search-box {
          width: 260px;
          padding: 6px 12px;
          border-radius: 6px;
          border: 1px solid #ccc;
   
          transition: all 0.4s ease;
        }
        .search-box:focus {
          width: 330px;
         
        }
        .search-box {
  width: 260px;
  padding: 8px 14px;
  border-radius: 8px;
  border: 1.5px solid rgba(255,255,255,0.2);
  background: rgba(255,255,255,0.05);
  backdrop-filter: blur(12px);
  color: #fff;
  
  transition: 
    width 0.4s ease,
    box-shadow 0.4s ease,
    border-color 0.4s ease,
    background 0.4s ease;
  
  box-shadow: 0 0 10px rgba(0,0,0,0.25);
}

/* Focus Animation */
.search-box:focus {
  width: 340px;
  background: rgba(255,255,255,0.12);

  box-shadow: 
    0 0 10px rgba(13,110,253,0.5),
    0 0 25px rgba(13,110,253,0.2);
  outline: none;
}

/* Glow Pulse Animation */
.search-box:focus {
  animation: glowPulse 1.5s infinite ease-in-out;
}

@keyframes glowPulse {
  0% {
    box-shadow: 
      0 0 1px rgba(13,110,253,0.6),
      0 0 1px rgba(13,110,253,0.2);
  }
  50% {
    box-shadow: 
      0 0 1px rgba(13,110,253,0.9),
      0 0 1px rgba(13,110,253,0.3);
  }
  100% {
    box-shadow: 
      0 0 1px rgba(13,110,253,0.6),
      0 0 1px rgba(13,110,253,0.2);
  }
}

   `}</style>
    </>
  );
}