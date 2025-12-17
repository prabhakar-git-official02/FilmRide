import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "@mui/material/Button";
export default function Navbar({ search, setSearch }) {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const logout = () => {
    localStorage.removeItem("googleToken");
    navigate("/");
  };

  return (
    <>
      <nav
        className={`navbar navbar-expand-md fixed-top  ${scrolled ? "nav-scrolled" : "nav-top"
          }`}
      >
        <div className="container-fluid px-3">
          {/* BRAND */}
          <Link
            to="/"
            className="navbar-brand brand-animate d-flex align-items-center gap-2"
          >
            <img src="movielogo.png" alt="logo" className="brand-logo" style={{width : `60px` , height : `60px`}}/> 
            <span
              className={`brand-text-emboss col-sm ${window.innerWidth < 576 ? 'fs-5' : 'fs-3'}
                 ${scrolled ? "dark" : "light"}`}
               
            >
              Film Ride
            </span>
          </Link>

          {/* TOGGLER */}
          <Button
          variant="contained"
          color="primary"
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span
              className={`navbar-toggler-icon ${scrolled ? "toggle-dark" : "toggle-light"
                }`}
            ></span>
          </Button>

          {/* COLLAPSE */}
          <div className="collapse navbar-collapse" id="navbarNav">
            {/* LEFT LINKS */}
            <ul className="navbar-nav me-auto mt-3 mt-sm-0  ">
              <li className="nav-item  d-flex justify-content-sm-start">
                <Link
                  to="/storecard"
                  className={`nav-link checkout-pill w-sm-50 w-md-100  p-2 p-sm-2 mx-2 mx-md-0 mx-lg-0 text-center mt-1 ${scrolled ? "dark" : "light"
                    }`}
                >
                  Booking Summary
                </Link>
              </li>
            </ul>

            {/* RIGHT SIDE */}
            <form
              className="d-flex mt-sm-4 mt-4 mt-md-0 flex-column justify-content-sm-start flex-sm-row align-items-stretch gap-2 ms-sm-auto"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="search"
                className={`search-box mx-sm-3  ${scrolled ? "bg-dark text-light" : "bg-light text-dark"
                  }`}
                placeholder="🔍 Search movies..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              {localStorage.getItem("googleToken") ? (
                <Button
                variant="contained"
                color="error"
                  type="button"
                  onClick={logout}
                  className="btn btn-danger px-4"
                >
                  Logout
                </Button>
              ) : (
                <Button
                variant="contained"
                color="primary"
                  type="button"
                  onClick={() => navigate("/login")}
                  className="btn btn-primary px-4 "
                >
                  Login
                </Button>
              )}
            </form>
          </div>
        </div>
      </nav>

      {/* CSS */}
      <style>{`
      @media (min-width : 576px){
  .w-sm-50 {
    width: 50% !important;
  }

  @media (min-width : 768px){
  .w-md-100 {
  width : 100% !important;
  }
  }
}

        /* NAV BACKGROUND */
        .nav-top {
          background: #262d35;
          transition: all 0.4s ease;
        }

        .nav-scrolled {
          background: #ffffff;
          box-shadow: 0 4px 12px rgba(0,0,0,0.2);
          transition: all 0.4s ease;
        }

        /* EMBOSSED 3D TEXT */
.brand-text-emboss {
  font-family: "Segoe UI", "Montserrat", system-ui, sans-serif;
  font-size: 27px;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  position: relative;
  transition: all 0.4s ease;
}

/* LIGHT NAVBAR */
.brand-text-emboss.light {
  color: #ffffff;
  text-shadow:
    0 1px 0 #d9d9d9,
    0 2px 0 #c2c2c2,
    0 3px 0 #ababab,
    0 4px 6px rgba(0,0,0,0.4);
}

/* DARK NAVBAR */
.brand-text-emboss.dark {
  color: #1a1a1a;
  text-shadow:
    0 1px 0 #e0e0e0,
    0 2px 0 #c8c8c8,
    0 3px 0 #b0b0b0,
    0 4px 6px rgba(0,0,0,0.3);
}

/* HOVER – DEPTH MOVE */
.brand-animate:hover .brand-text-emboss {
  transform: translateY(-2px);
  text-shadow:
    0 2px 0 #0d6efd,
    0 4px 0 #0a58ca,
    0 6px 12px rgba(13,110,253,0.6);
}


        /* LOGO */
.brand-logo {
  width: 60px;
  height: 60px;
  transition: transform 0.4s ease;
}

.brand-animate:hover .brand-logo {
  transform: rotate(-10deg) scale(1.1);
}

/* STRONG CINEMA TEXT */
.brand-text-3d {
  font-family: "Impact", "Anton", "Bebas Neue", sans-serif;
  font-size: 30px;
  letter-spacing: 3px;
  text-transform: uppercase;
  position: relative;
  transition: all 0.4s ease;
}

/* LIGHT NAV */
.brand-text-3d.light {
  color: #ffffff;
  text-shadow:
    1px 1px 0 #0d6efd,
    2px 2px 0 #0a58ca,
    3px 3px 6px rgba(0,0,0,0.6);
}

/* DARK NAV */
.brand-text-3d.dark {
  color: #111111;
  text-shadow:
    1px 1px 0 #0d6efd,
    2px 2px 0 #0a58ca,
    3px 3px 6px rgba(0,0,0,0.3);
}

/* HOVER EFFECT */
.brand-animate:hover .brand-text-3d {
  transform: translateY(-2px) scale(1.05);
  text-shadow:
    2px 2px 0 #0d6efd,
    4px 4px 10px rgba(13,110,253,0.6);
}


        /* BRAND */
        .brand-light {
          color: #ffffff;
          font-size: 24px;
          font-weight: 700;
        }

        /* Brand Wrapper */
.brand-animate {
  text-decoration: none;
  transition: transform 0.4s ease;
}

/* Hover lift */
.brand-animate:hover {
  transform: translateY(-2px);
}

/* Logo Animation */
.brand-logo {
  width: 42px;
  height: 42px;
  transition: 
    transform 0.4s ease,
    filter 0.4s ease;
}

/* Rotate + glow on hover */
.brand-animate:hover .brand-logo {
  transform: rotate(-8deg) scale(1.08);
  filter: drop-shadow(0 0 8px rgba(13,110,253,0.6));
}

/* Brand Text */
.brand-text {
  font-family: "Montserrat", "Poppins", system-ui, sans-serif;
  font-size: 26px;
  font-weight: 800;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  transition: color 0.4s ease, text-shadow 0.4s ease;
}

.brand-text.light {
  color: #ffffff;
}

.brand-text.dark {
  color: #111111;
}

/* Subtle cinema glow */
.brand-animate:hover .brand-text {
  text-shadow:
    0 0 8px rgba(13,110,253,0.5),
    0 0 16px rgba(13,110,253,0.25);
}



        .brand-dark {
          color: #000000;
          font-size: 24px;
          font-weight: 700;
        }

        /* TOGGLE ICON */
        .toggle-light {
          filter: invert(100%);
        }

        .toggle-dark {
          filter: invert(0%);
        }

        /* NAV LINK */
        .custom-link {
          font-size: 18px;
          position: relative;
        }

        .custom-link::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 0;
          width: 0%;
          height: 2px;
          background: #0d6efd;
          transition: width 0.3s ease;
        }

        .custom-link:hover::after {
          width: 100%;
        }

       /* SEARCH BOX BASE */
.search-box {
  width: 220px;
  padding: 8px 14px;
  border-radius: 8px;
  border: 1px solid rgba(255,255,255,0.2);
  transition:
    width 0.45s ease,
    box-shadow 0.45s ease,
    background-color 0.45s ease;
}

/* DESKTOP SLIDE ANIMATION */
@media (min-width: 768px) {
  .search-box:focus {
    width: 300px;              /* 👈 slide expand */
    box-shadow:
      0 0 14px rgba(13,110,253,0.6);
    outline: none;
  }
}

/* MOBILE SAFE */
@media (max-width: 767px) {
  .search-box {
    width: 50%;
    transition : 0.3s;
    outline : none;
  }
}

@media (max-width: 576px) {
  .search-box {
    width: 100%;
    transition : 0.3s;
    outline : none;
  }
}

.search-box {
  transform-origin: right center;
}



.navbar-toggler:focus,
.navbar-toggler:active,
.navbar-toggler:focus-visible {
  outline: none !important;
  box-shadow: none !important;
}

.checkout-pill {
  padding: 2px 18px;
  border-radius: 999px;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  transition: all 0.35s ease;
}

/* Light navbar */
.checkout-pill.light {
  color: #ffffff;
  border: 2px solid rgba(255,255,255,0.4);
}

/* Dark navbar */
.checkout-pill.dark {
  color: #0d6efd;
  border: 2px solid rgba(13,110,253,0.4);
}

/* Hover effect */
.checkout-pill:hover {
  background: #0d6efd;
  color: #ffffff !important;
  box-shadow: 0 0 12px rgba(13,110,253,0.6);
  transform: translateY(-2px);
}

      `}</style>
    </>
  );
}
