import { useContext, useState } from "react";
import { MyContext } from "../Provider";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import SideNav from "../Navbar/SideNav.jsx";
import Button from "@mui/material/Button";
function Eleven() {
  const location = useLocation();
  const {
    selectedTheatre = "",
    selectedImage = "",
    selectedTime11AM = "",
  } = location.state || {};

  const movies = useContext(MyContext);
  const { id } = useParams();
  const movie = movies.find((item) => item._id === id);
  const navigate = useNavigate();

  const [seatID, setSeatID] = useState([]);
  const [dayID, setDayID] = useState("");

  const seatSelect = (seatbtn) => {
    setSeatID([...seatID, seatbtn]);
  };

  const daySelect = (daybtn) => {
    setDayID(daybtn);
  };

  const date = [
    "Mon 1,Jan",
    "Tue 2,Jan",
    "Wed 3,Jan",
    "Thu 4,Jan",
    "Fri 5,Jan",
    "Sat 6,Jan",
    "Sun 7,Jan",
  ];

  const rows = [
    { seats: ["A1","A2","A3","A4","A5","A6","A7","A8","A9","A10"] },
    { seats: ["B1","B2","B3","B4","B5","B6","B7","B8","B9","B10"] },
    { seats: ["C1","C2","C3","C4","C5","C6","C7","C8","C9","C10"] },
  ];

  function Alert() {
    if (dayID.length === 0) {
      return alert("Select Date!");
    } else if (seatID.length === 0) {
      return alert("Select Seats!");
    }
  }

  return (
    <div className="container-fluid">
      <div className="row">
        <SideNav />
      </div>

      <div className="row mt-5 p-3 justify-content-center">
        {movie && (
          <div className="container mt-4" style={{ maxWidth: "1100px" }}>
            
            {/* DATE SELECTION */}
            <h3 className="text-center mt-5 mb-3">Select Date</h3>
            <div className="row g-2 justify-content-center">
              {date.map((item) => (
                <div
                  key={item}
                  className="col-xl-1 col-lg-2 col-md-3 col-sm-4 col-6 d-flex"
                >
                  <Button
                                                  variant="contained"

              color={`${
                  movie.timing.elevenAM === "Available"
                    ? "success"
                    : movie.timing.elevenAM=== "Fast Filling"
                    ? "warning"
                    : "error"
                }`}
                  
                    onClick={() => daySelect(item)}
                    className={`btn w-100 py-2 shadow-sm rounded-4 ${
                      movie.timing.elevenAM === "Available"
                        ? "btn-success"
                        : movie.timing.elevenAM === "Fast Filling"
                        ? "btn-warning"
                        : "disabled btn-secondary"
                    }`}
                    style={{
                      fontWeight: dayID === item ? "600" : "400",
                      backgroundColor: dayID === item ? "#0d6efd" : "",
                      color: dayID === item ? "white" : "",
                      border: "none",
                      transition: "0.3s",
                      fontSize: "0.85rem",
                      minHeight: "48px",
                    }}
                  >
                    {item}
                  </Button>
                </div>
              ))}
            </div>

            {/* SEAT SELECTION */}
            <h3 className="text-center mt-5 mb-3">Select Seats</h3>

            {rows.map((row, index) => (
              <div
                key={index}
                className="row justify-content-center mb-4"
              >
                <div className="col-12 col-md-10 d-flex justify-content-center flex-wrap gap-2">
                  {row.seats.map((seat) => (
                    <Button
                                                    variant="contained"

              color={`${
                  movie.timing.elevenAM=== "Available"
                    ? "success"
                    : movie.timing.elevenAM=== "Fast Filling"
                    ? "warning"
                    : "error"
                }`}
                      key={seat}
                      onClick={() => seatSelect(seat)}
                      className={`btn rounded-3 shadow-sm ${
                        movie.timing.elevenAM === "Available"
                          ? "btn-success"
                          : movie.timing.elevenAM === "Fast Filling"
                          ? "btn-warning"
                          : "disabled btn-secondary"
                      }`}
                      style={{
                        width: "52px",
                        height: "42px",
                        fontSize: "0.85rem",
                        fontWeight: seatID.includes(seat) ? "600" : "400",
                        backgroundColor: seatID.includes(seat) ? "#0d6efd" : "",
                        color: seatID.includes(seat) ? "white" : "",
                        border: "none",
                        transition: "0.25s",
                      }}
                    >
                      {seat}
                    </Button>
                  ))}
                </div>
              </div>
            ))}

            {/* ACTION BUTTONS */}
            <div className="text-center mt-4 mb-5">
              <button
                className="btn btn-outline-danger px-4 py-2 me-3"
                onClick={() => {
                  setSeatID([]);
                  setDayID("");
                }}
              >
                Clear
              </button>

              <Button
              variant="contained"
              color="primary"
                className="btn btn-primary px-4 py-2"
                onClick={() =>
                  dayID.length !== 0 && seatID.length !== 0
                    ? navigate(`/savecard/${movie._id}`, {
                        state: {
                          selectedTheatre,
                          selectedImage,
                          selectedTime11AM,
                          selectedSeat: seatID,
                          selectedday: dayID,
                        },
                      })
                    : Alert()
                }
              >
                Add to Cart
              </Button>
            </div>

            {/* ANIMATIONS */}
            <style>
              {`
                button:hover {
                  transform: scale(1.06);
                }
              `}
            </style>
          </div>
        )}
      </div>
    </div>
  );
}

export default Eleven;

