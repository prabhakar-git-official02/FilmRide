import { useState } from "react";
import { useLocation } from "react-router-dom";
import SideNav from '../Navbar/SideNav'
function Payment() {
  const location = useLocation();

  const [CartMovies, setCartMovies] = useState([location.state]);
  const [handlingFees, setHandling] = useState(20.7);
  const [gatewayCharge, setGateway] = useState(16.74);

  return (
    <>
      <div className="row m-0 payment-bg ">
        {CartMovies.map((item, index) => (
          <div className="col-lg-4 col-md-6 col-sm-12 mx-auto mt-3" key={index}>

            {/* MOVIE CARD */}
            <div className="card premium-card p-3 float-card mt-3">
              <div className="d-flex gap-3 ">
                <img src={item.poster} className="poster" alt="movie" />

                <div className="d-flex justify-content-center w-100">
                 <div className="d-flex flex-column mt-4 align-items-center">
                  <h5 className="movie-title">{item.Title}</h5>
                  <p className="sub-text">{item.Theatre}</p>
                  <p className="sub-text">{item.date}, {item.Time}</p>
                  </div>
                </div>
              </div>

              <div className="ticket-box mt-3">
                <div className="ticket-count">
                  {item.Seats.length}
                  <span>Tickets</span>
                </div>
                <div className="seat-info">
                  Seats : {`${item.Seats}`}
                </div>
              </div>
            </div>

            {/* PAYMENT CARD */}
            <div className="card premium-card p-3 mt-4 glow-card">
              <div className="price-row">
                <span>Subtotal</span>
                <span>₹{item.totalPrice}.00</span>
              </div>

              <div className="price-row">
                <span>Handling Fees</span>
                <span>₹{handlingFees}</span>
              </div>

              <div className="price-row">
                <span>Gateway Charges</span>
                <span>₹{gatewayCharge}</span>
              </div>

              <hr />

              <div className="form-check fancy-radio">
                <input type="radio" className="form-check-input" name="pay" />
                <label>Credit / Debit Card</label>
              </div>

              <div className="form-check fancy-radio mt-2">
                <input type="radio" className="form-check-input" name="pay" />
                <label>Net Banking</label>
              </div>

              <button className="btn pay-now mt-4">
                Pay ₹{(item.totalPrice + handlingFees + gatewayCharge).toFixed(2)}
              </button>
            </div>
          </div>
        ))}
      </div>

     
      <style>{`
        /* BACKGROUND */
        .payment-bg {
          min-height: 100vh;
          background: radial-gradient(circle at top, #1a1a2e, #0f0f1a);
          padding: 50px 15px;
        }

        /* CARD BASE */
        .premium-card {
          background: linear-gradient(145deg, #18182a, #0f0f1c);
          border-radius: 18px;
          border: 1px solid rgba(255,255,255,0.08);
          color: #fff;
          box-shadow: 0 15px 40px rgba(0,0,0,0.7);
          animation: slideFade 0.7s ease;
        }

        /* FLOAT EFFECT */
        .float-card {
          animation: float 3s ease-in-out infinite;
        }

        @keyframes float {
          0% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
          100% { transform: translateY(0); }
        }

        /* POSTER */
        .poster {
          width: 95px;
          height: 140px;
          border-radius: 12px;
          object-fit: cover;
          box-shadow: 0 0 20px rgba(255,0,100,0.4);
        }

        /* TEXT */
        .movie-title {
          font-weight: 600;
          letter-spacing: 0.5px;
        }

        .sub-text {
          font-size: 13px;
          color: #b3b3c6;
        }

        /* TICKET BOX */
        .ticket-box {
          display: flex;
          align-items: center;
          background: rgba(255,255,255,0.05);
          padding: 12px;
          border-radius: 12px;
        }

        .ticket-count {
          font-size: 22px;
          font-weight: bold;
          margin-right: 15px;
          color: #ffcc00;
        }

        .ticket-count span {
          display: block;
          font-size: 12px;
        }

        .seat-info {
          font-size: 14px;
          color: #ddd;
        }

        /* PRICE */
        .price-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 8px;
          font-size: 14px;
          color: #ddd;
        }

        hr {
          border-color: rgba(255,255,255,0.15);
        }

        /* RADIO */
        .fancy-radio label {
          margin-left: 8px;
          cursor: pointer;
        }

        /* PAY BUTTON */
        .pay-now {
          width: 100%;
          background: linear-gradient(90deg, #ffcc00, #ff7a00);
          border: none;
          font-weight: bold;
          border-radius: 14px;
          padding: 12px;
          animation: pulse 1.6s infinite;
        }

        @keyframes pulse {
          0% { box-shadow: 0 0 0 rgba(255,204,0,0.7); }
          50% { box-shadow: 0 0 10px rgba(255,204,0,0.9); }
          100% { box-shadow: 0 0 0 rgba(255,204,0,0.7); }
        }

        /* ENTRY */
        @keyframes slideFade {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
}

export default Payment;



