import { useContext ,useState} from "react";
import { MyContext } from "../Provider";
import { useParams, useNavigate } from "react-router-dom";
import styles from "./TheatreList.module.css";
import SideNav from '../Navbar/SideNav.jsx'
function TheatreList() {
  const navigate = useNavigate();
  const movies = useContext(MyContext);
  const { id } = useParams();
  const movie = movies.find((item) => item._id === id);
  console.log(movie)
  return (
    <>

      {movie && (
        <div className="container my-5">
          <div className="row">
            <SideNav/>
          </div>
          <div className={`row ${styles.theatremt}`}>
          <h2 className={`display-5 fw-bold `}>Theatres</h2>

          <div className="row g-3">
            {movie.Theatres.map((item, index) => (
              <div
                className="col-12 col-md-6 col-lg-4 theatre-animate"
                key={index}
              >
                <div
                  className="card shadow-lg theatre-card" 
                   onClick={() => { navigate(`/timing/${movie._id}`,{state : {selectedTheatre : item , selectedImage : movie.image}})}}
                >
                  <div className="card-body d-flex justify-content-between align-items-center">
                    <h5 className="m-0" >{item}</h5>
                    <span className="badge bg-success px-3 py-2">Available</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          </div>
        </div>
      )}


    </>
  );
  
}

export default TheatreList;

