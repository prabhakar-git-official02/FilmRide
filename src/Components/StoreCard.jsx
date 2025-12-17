import { useEffect, useState } from "react";
import SideNav from '../Navbar/SideNav.jsx'
import { useNavigate } from "react-router-dom";
import Button from "@mui/material/Button";

function StoreCard() {
  const [CartMovies, setCartMovies] = useState([]);
const navigate = useNavigate()
  
  useEffect(() => {
    const saved = localStorage.getItem("myMovies");
    if (saved) {
      setCartMovies(JSON.parse(saved));
    }
  }, []);


  const clearCard = (deleteindex) => {
    console.log(deleteindex);
    const newList = CartMovies.filter((_, i) => i !== deleteindex);
    setCartMovies(newList);
    localStorage.setItem("myMovies", JSON.stringify(newList));
  };

  return (
    <>
      <div className="container py-4">
        <div className="row">
          <SideNav/>
        </div>
        <div className="row g-4 pt-4 mt-5">
          <p className="display-6">Order Summary</p>
          {CartMovies.map((item, index) => (
            <div className="col-12 col-sm-6 col-lg-4" key={item._id}>
              <div className="ticket-card fade-in">
                <div className="ticket-header">
                  <img src={`${item.poster}`} className="rounded" alt="img" style={{width : `100px`}}/>
                  <h3 className="mt-2">{item.Title}</h3>
                </div>

                <div className="ticket-body">
                  <p><strong>Theatre:</strong> {item.Theatre}</p>
                  <p><strong>Date:</strong> {item.date}</p>
                  <p><strong>Time:</strong> {item.Time}</p>
                  <p>
                    <strong>Seats:</strong> {item.Seats?.join(", ")} (
                    {item.Seats?.length})
                  </p>
                  <p><strong>Total Price : ₹{item.totalPrice}</strong></p>

                  <Button variant="contained" color="primary" className="p-2 rounded-3" onClick={() => navigate(`/payment`,{state : item})}>Book</Button>
                  <Button variant="contained"
                  color="error"
                    onClick={() => clearCard(index)}
                    className="btn bg-danger text-white rounded-3 p-2 mt-1 mx-2 mb-1"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* INTERNAL CSS BELOW */}
      <style>{`
        .ticket-card {
          background: #fff;
          border-radius: 16px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.15);
          padding: 20px;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .ticket-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 8px 25px rgba(0,0,0,0.25);
        }

        .ticket-header h3 {
          font-size: 1.4rem;
          font-weight: bold;
          margin-bottom: 12px;
          color: #222;
        }

        .ticket-body p {
          margin: 5px 0;
          font-size: 0.95rem;
        }

        .price {
          background: linear-gradient(135deg,#ff6b6b,#ff8e53);
          border: none;
          padding: 8px 18px;
          border-radius: 10px;
          color: white;
          font-size: 1rem;
          margin-right: 5px;
          transition: 0.3s ease;
        }

        .price:hover {
          transform: scale(1.05);
          opacity: 0.9;
        }

        .cancel-btn {
          background: #222;
          color: #fff !important;
          border-radius: 10px;
          padding: 10px 16px;
          transition: background 0.3s ease, transform 0.3s ease;
        }

        .cancel-btn:hover {
          background: #555;
          transform: scale(1.05);
        }

        /* Fade-in animation */
        .fade-in {
          opacity: 0;
          transform: translateY(20px);
          animation: fadeInUp 0.6s forwards;
        }

        @keyframes fadeInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Make text adjust cleanly */
        @media (max-width: 576px) {
          .ticket-header h3 {
            font-size: 1.2rem;
          }
          .ticket-card {
            padding: 16px;
          }
        }

      `}</style>
   
    </>
  );
}

export default StoreCard;

