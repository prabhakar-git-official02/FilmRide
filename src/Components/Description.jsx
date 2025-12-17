import { useContext } from "react";
import { MyContext } from "../Provider";
import { useParams } from "react-router-dom";
import styles from "./Description.module.css";
import { useNavigate } from "react-router-dom";
import SideNav from '../Navbar/SideNav.jsx'
import Button from "@mui/material/Button";
function Description() {

  const { id } = useParams();
  const movies = useContext(MyContext);
  const naviagate = useNavigate()
  const movie = movies.find((item) => item._id === id);
console.log(movie)
  return (
    <>

      {movie && (
        <div className="container-fluid my-5">
          <div className="row">
            <SideNav/>
          </div>
          <div className={`row shadow-lg d-flex align-items-center justify-content-center rounded-4  p-4    ${styles.cardCustom} ${styles.descmt}`} >

            {/* LEFT CONTENT (COL-12 MOBILE, COL-7 DESKTOP) */}
            <div className="col-12 col-md-7 mb-4 mb-md-0 ">
              <h1 className="fw-bold mb-3">{movie.title}</h1>
              <p><strong>Director:</strong> {movie.director}</p>
              <p><strong>Budget:</strong> {movie.budget}</p>
              <p><strong>Release Date:</strong> {movie.releasedate}</p>
              <p className="mb-3"><strong>Synopsis:</strong> {movie.description}</p>

              <h3 className="text-success fw-bold">Ticket : ₹{movie.ticketprice}</h3>
              <Button variant="contained" color="primary" className="btn btn-primary mt-3" onClick={() => naviagate(`/theatres/${movie._id}`)}>Add to Cart</Button>
            </div>

            {/* RIGHT IMAGE (COL-12 MOBILE, COL-5 DESKTOP) */}
            <div className="col-12 col-md-5 d-flex justify-content-center">
              <img
                src={`${movie.image}`}
                alt={movie.title}
                className={`shadow rounded-4 ${styles.movieImg}`}
              />
            </div>

          </div>
        </div>
      )}
    </>
  );
}

export default Description;


