import { useLocation, useParams, useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { MyContext } from "../Provider";
import SideNav from '../Navbar/SideNav.jsx'
import Button from "@mui/material/Button";
function SaveCard() {

  const [store, setStore] = useState([]);
  const navigate = useNavigate()
  const [selectedTheatre, setSelectedTheatre] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedSeat, setSelectedSeat] = useState([]);
  const [selectedday, setSelectedday] = useState("");


  // const navigate = useNavigate();
  const location = useLocation();

  // Load localStorage once
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("myMovies")) || [];
    setStore(saved);
  }, []);

  // Read values from previous page
  useEffect(() => {
    const {
      selectedTheatre = "",
      selectedTime11AM = "",
      selectedTime2PM = "",
      selectedTime6PM = "",
      selectedTime10PM = "",
      selectedSeat = [],
      selectedday = "",
    } = location.state || {};

    const finalTime =
      [selectedTime11AM ||
       selectedTime10PM ||
        selectedTime6PM  ||
      selectedTime2PM ]
     
      

    setSelectedTheatre(selectedTheatre);
    setSelectedTime(finalTime);
    setSelectedSeat(selectedSeat);
    setSelectedday(selectedday);
  }, [location]);

  // Save updated store to localStorage
  useEffect(() => {
    localStorage.setItem("myMovies", JSON.stringify(store));
  }, [store]);

  const { id } = useParams();
  const movies = useContext(MyContext);
  const movie = movies.find((item) => item._id === id);

  const [animate, setAnimate] = useState({ opacity: 0, transform: 20 });

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimate({ opacity: 1, transform: 0 });
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  if (!movie) return <p>Loading...</p>;
  const TotalPrice = movie.ticketprice * selectedSeat.length;
console.log(store)



  return (
    <div className="container my-5">
      <div className="row">
        <SideNav/>
      </div>
      <div
        className="row shadow p-4  rounded-3 bg-white align-items-center "
        style={{
          opacity: animate.opacity,
          transform: `translateY(${animate.transform}px)`,
          transition: "all 0.6s ease",
          minHeight: "400px",
          margin : "6rem 0rem 1rem 0rem",
        }}
      >
        {/* Image */}
        <div className="col-12 col-md-5  text-center mb-3 mb-md-0">
          <div
            style={{
              width: "100%",
              height: "300px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: "#f0f0f0",
              borderRadius: "10px",
              overflow: "hidden",
            }}
          >
            <img
              src={movie.image}
              alt={movie.title}
              style={{
                maxWidth: "100%",
                maxHeight: "100%",
                objectFit: "contain",
              }}
            />
          </div>
        </div>

        {/* Content */}
        <div className="col-12 col-md-7">
          <h2 className="mb-2">🎬 Movie : {movie.title}</h2>
          <p className="mb-2">🎥 Director: {movie.director}</p>
          <p className="mb-2">🏛️ Theatre: {selectedTheatre}</p>
          <p className="mb-2">⏰ Time: {selectedTime}</p>
          <p className="mb-2">📅 Date: {selectedday}</p>

          <p className="mb-2">
            🎟️ Seats:
            {selectedSeat.map((seat) => (
              <span key={seat} className="badge bg-primary mx-1">
                {seat}
              </span>
            ))}
          </p>

          <p>💰 Total Price : ₹{TotalPrice}</p>

          <Button
          variant="contained"
          color="success"
            onClick={() => {
              const newBooking = {
                Title: movie.title,
                Theatre: selectedTheatre,
                Time: selectedTime,
                date: selectedday,
                Seats: selectedSeat,
                totalPrice: TotalPrice,
                poster : movie.image
              };
              setStore(prev => [...prev,newBooking]);
              navigate(`/storecard/`)
              
            }}
            className="btn btn-success mt-3 "
            style={{ transition: "all 0.3s ease", border: "none" }}
          >
            Book
          </Button>
        </div>
      </div>
    </div>
  );
}

export default SaveCard;
