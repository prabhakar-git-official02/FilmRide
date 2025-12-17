import { useContext } from "react";
import { MyContext } from "../Provider";
import { useNavigate } from "react-router-dom";
import Button from "@mui/material/Button";
function Carousal() {
  const navigate = useNavigate()

  const getMovies = useContext(MyContext);

  const selectedMovies = getMovies.filter((item) => item.id === 2 || item.id === 4 || item.id === 8)

  const imgArr = ['sherlock (1).jpg','spiderman (1).jpg','avatarNew.jpg']
  return(
    <>
      <div
        id="demo"
        className="carousel slide movie-carousel m-0"
        data-bs-ride="carousel"
      >

        {/* Indicators */}
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#demo" data-bs-slide-to="0" className="active"></button>
          <button type="button" data-bs-target="#demo" data-bs-slide-to="1"></button>
          <button type="button" data-bs-target="#demo" data-bs-slide-to="2"></button>
        </div>

        {/* Slides */}
        <div className="carousel-inner" style={{ borderRadius : `10px`}}>

          {/* Slide 1 */}
          {selectedMovies.map((item,index) => ( <div key={item.id}  className={`carousel-item ${index === 0 ? 'active' : "" }`}>
            <img src={`${imgArr[index]}`} alt="carousal-image" className="d-block carousel-img" />
            <div className="carousel-overlay"></div>

            <div className=" carousel-caption custom-caption">
              <div >
              <h1>{item.title}</h1>
              <p>Action • Thriller • 2h 45m</p>
              <Button variant="contained" color="success" className="btn btn-success btn-sm" onClick={() => navigate(`/desc/${item._id}`)}>Book Now</Button>
              </div>
            </div>
          </div>))}

        {/* Controls */}
        <button className="carousel-control-prev"  type="button" data-bs-target="#demo" data-bs-slide="prev">
          <span className="carousel-control-prev-icon mb-own"></span>
        </button>

        <button className="carousel-control-next mb-own" type="button" data-bs-target="#demo" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>
    </div>
      {/* CSS */}
      <style>
        {`

        .mb-own {
        margin-bottom : 6rem;
        }

        /* Carousel main container */
.movie-carousel {
  width: 100%;
  overflow: hidden;
}

/* All images same size */
.carousel-img {
  width: 100%;
  height: 75vh; /* Desktop default */
  object-fit: cover; /* image stretch aagaama crop */
}

/* Dark overlay for text visibility */
.carousel-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to right,
    rgba(0, 0, 0, 0.7),
    rgba(0, 0, 0, 0.2),
    rgba(0, 0, 0, 0.7)
  );
  z-index: 1;
}

/* Caption positioning */
.custom-caption {
  position: absolute;
  left: 5%;
  bottom: 10%;
  text-align: left;
  z-index: 2;
  animation: fadeUp 1.2s ease-in-out;
}

/* Caption text */
.custom-caption h3 {
  font-size: 2.5rem;
  font-weight: bold;
}

.custom-caption p {
  font-size: 1rem;
  opacity: 0.9;
}

/* Button animation */
.custom-caption button {
  margin-top: 10px;
  padding: 8px 16px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.custom-caption button:hover {
  transform: scale(1.08);
  box-shadow: 0 4px 15px rgba(7, 94, 17, 0.6);
}

/* Slide smooth animation */
.carousel-item {
  transition: transform 0.8s ease-in-out;
}

/* Fade up animation */
@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Tablet */
@media (max-width: 992px) {
  .carousel-img {
    height: 70vh;
  }

  .custom-caption h3 {
    font-size: 2rem;
  }
}

/* Mobile */
@media (max-width: 576px) {
  .carousel-img {
    height: 55vh;
  }

  .custom-caption {
    bottom: 15%;
  }

  .custom-caption h3 {
    font-size: 1.5rem;
  }

  .custom-caption p {
    font-size: 0.85rem;
  }
}

        `}
      </style>
    </>
  );
}

export default Carousal;



