import { useContext } from "react";
import { MyContext } from "../Provider";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import SideNav from '../Navbar/SideNav.jsx'
import Button from "@mui/material/Button";
function Timing() {
  const location = useLocation();
  const { selectedTheatre ,selectedImage} = location.state || {};
  const movies = useContext(MyContext);
  const { id } = useParams();
  const movie = movies.find((item) => item._id === id);
  const navigate = useNavigate();

  return (
    <>
      {movie && (
       
        <div className="container-fluid">
          <div className="row">
            <SideNav/>
          </div>

          <div className="row mt-5 p-3">
        <div
          className="container mt-5 timingmt"
          style={{
            animation: "fadeIn 0.8s ease",
          }}
        >
          <h2 className="display-5 mb-4 text-center">Show Timing</h2>

          {/* Row 1 */}
          <div className="row g-4 justify-content-center">

            {/* 11 AM */}
            <div className="col-12 col-md-5 d-flex align-items-center justify-content-between p-3 shadow rounded-4"
              style={{ background: "#f8f9fa", animation: "slideUp 0.7s" }}>
              
              <div>
                {movie.timing.elevenAM === "Available" ? (
                  <span className="h5 text-success">Available</span>
                ) : movie.timing.elevenAM === "Fast Filling" ? (
                  <span className="h5 text-warning">Fast Filling</span>
                ) : (
                  <span className="h5 text-danger">Sold</span>
                )}
              </div>

              <Button
              variant="contained"

              color={`${
                  movie.timing.elevenAM === "Available"
                    ? "success"
                    : movie.timing.elevenAM === "Fast Filling"
                    ? "warning"
                    : "error"
                }`}

                onClick={() => {
                  navigate(`/eleven/${movie._id}`, {
                    state: { selectedTheatre, selectedTime11AM: "11.00 AM" },
                  });
                }}
                className={`btn px-4 py-2 rounded-4 ${
                  movie.timing.elevenAM === "Available"
                    ? "btn-success"
                    : movie.timing.elevenAM === "Fast Filling"
                    ? "btn-warning"
                    : "btn-danger"
                }`}
                style={{
                  transition: "0.3s",
                }}
              >
                {movie.slots[0]}
              </Button>
            </div>

            {/* 2 PM */}
            <div className="col-12 col-md-5 mx-3 d-flex align-items-center justify-content-between p-3 shadow rounded-4"
              style={{ background: "#f8f9fa", animation: "slideUp 0.8s" }}>

              <div>
                {movie.timing.twoPM === "Available" ? (
                  <span className="h5 text-success">Available</span>
                ) : movie.timing.twoPM === "Fast Filling" ? (
                  <span className="h5 text-warning">Fast Filling</span>
                ) : (
                  <span className="h5 text-danger">Sold</span>
                )}
              </div>

              <Button
              variant="contained"
                            color={`${
                  movie.timing.twoPM === "Available"
                    ? "success"
                    : movie.timing.twoPM === "Fast Filling"
                    ? "warning"
                    : "error"
                }`}
                onClick={() => {
                  navigate(`/two/${movie._id}`, {
                    state: { selectedTheatre, selectedTime2PM: "2.00 PM" },
                  });
                }}
                className={`btn px-4 py-2 rounded-4 ${
                  movie.timing.twoPM === "Available"
                    ? "btn-success"
                    : movie.timing.twoPM === "Fast Filling"
                    ? "btn-warning"
                    : "btn-danger"
                }`}
                style={{ transition: "0.3s" }}
              >
                {movie.slots[1]}
              </Button>
            </div>
          </div>

          {/* Row 2 */}
          <div className="row g-4 justify-content-center mt-3">

            {/* 6 PM */}
            <div className="col-12 col-md-5 d-flex align-items-center justify-content-between p-3 shadow rounded-4"
              style={{ background: "#f8f9fa", animation: "slideUp 0.9s" }}>

              <div>
                {movie.timing.sixPM === "Available" ? (
                  <span className="h5 text-success">Available</span>
                ) : movie.timing.sixPM === "Fast Filling" ? (
                  <span className="h5 text-warning">Fast Filling</span>
                ) : (
                  <span className="h5 text-danger">Sold</span>
                )}
              </div>

              <Button
              variant="contained"
                            color={`${
                  movie.timing.sixPM === "Available"
                    ? "success"
                    : movie.timing.sixPM === "Fast Filling"
                    ? "warning"
                    : "error"
                }`}
                onClick={() => {
                  navigate(`/six/${movie._id}`, {
                    state: { selectedTheatre, selectedTime6PM: "6.00 PM" },
                  });
                }}
                className={`btn px-4 py-2 rounded-4 ${
                  movie.timing.sixPM === "Available"
                    ? "btn-success"
                    : movie.timing.sixPM === "Fast Filling"
                    ? "btn-warning"
                    : "btn-danger"
                }`}
                style={{ transition: "0.3s" }}
              >
                {movie.slots[2]}
              </Button>
            </div>

            {/* 10 PM */}
            <div className="col-12 col-md-5 mx-3 d-flex align-items-center justify-content-between p-3 shadow rounded-4"
              style={{ background: "#f8f9fa", animation: "slideUp 1s" }}>

              <div>
                {movie.timing.tenPM === "Available" ? (
                  <span className="h5 text-success">Available</span>
                ) : movie.timing.tenPM === "Fast Filling" ? (
                  <span className="h5 text-warning">Fast Filling</span>
                ) : (
                  <span className="h5 text-danger">Sold</span>
                )}
              </div>

              <Button
              variant="contained"
                            color={`${
                  movie.timing.tenPM === "Available"
                    ? "success"
                    : movie.timing.tenPM === "Fast Filling"
                    ? "warning"
                    : "error"
                }`}
                onClick={() => {
                  navigate(`/ten/${movie._id}`, {
                    state: { selectedTheatre,selectedImage, selectedTime10PM: "10.00 PM" },
                  });
                }}
                className={`btn px-4 py-2 rounded-4 ${
                  movie.timing.tenPM === "Available"
                    ? "btn-success"
                    : movie.timing.tenPM === "Fast Filling"
                    ? "btn-warning"
                    : "btn-danger"
                }`}
                style={{ transition: "0.3s" }}
              >
                {movie.slots[3]}
              </Button>
            </div>
          </div>

          {/* Inline Animations */}
          <style>
            {`
            .timingmt {
            margin-top : 6rem !important
            }

            @keyframes fadeIn {
              from { opacity: 0; transform: translateY(10px); }
              to { opacity: 1; transform: translateY(0); }
            }
            @keyframes slideUp {
              from { opacity: 0; transform: translateY(20px); }
              to { opacity: 1; transform: translateY(0); }
            }
            button:hover {
              transform: scale(1.05);
              box-shadow: 0 4px 10px rgba(0,0,0,0.2);
            }
          `}
          </style>
        </div>
        </div>
        </div>
      )}
    </>
  );
}

export default Timing;

