import { useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";

function Login() {
  const navigate = useNavigate()

  return (
    <>
      {/* ===== HTML / JSX (TOP) ===== */}
      <div className="container-fluid login-wrapper">
        <div className="row w-100 justify-content-center">
          <div className="col-11 col-sm-8 col-md-6 col-lg-4">

            <div className="card shadow-lg p-4 login-card text-center">
              <div className="card-body">
                <h3 className="login-title mb-3">Google Login</h3>
                <p className="text-muted mb-4">
                  Sign in using your Google account
                </p>

                <div className="d-flex justify-content-center">
                  <GoogleLogin
                    onSuccess={(res) => {
                      localStorage.setItem("googleToken", res.credential);
                      navigate("/")
                    }}
                    onError={() => alert('Login Failed')}
                  />
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ===== INTERNAL CSS (BOTTOM) ===== */}
      <style>{`
        .login-wrapper {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #667eea, #764ba2);
          animation: bgFade 5s ease-in-out infinite alternate;
        }

        @keyframes bgFade {
          0% { filter: brightness(1); }
          100% { filter: brightness(1.1); }
        }

        .login-card {
          border-radius: 16px;
          animation: slideUp 0.8s ease;
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .login-title {
          font-weight: 600;
          letter-spacing: 1px;
        }
      `}</style>
    </>
  )
}

export default Login;

