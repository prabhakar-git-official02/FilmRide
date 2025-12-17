import { useContext } from "react";
import { MyContext } from "../Provider";
import { useNavigate } from "react-router-dom";
import './Home.css'
import Nav from '../Navbar/Nav.jsx';
import Carousal from '../Components/Carousal.jsx'
import { useState } from "react";


function Home(){
     const navigate = useNavigate()
     const getMovies  = useContext(MyContext)
     const [search,setSearch] = useState('')

    const NewRelease = getMovies.filter((item) => {
        if(item.id===2 || item.id === 4 || item.id === 6 || item.id === 8 || item.id === 10 || item.id === 12 || item.id === 14 || item.id === 16 || item.id === 18) {
          item.Release = 'New'
            return true;
        } 
        return false
       })   
       console.log(NewRelease)
       


    const Upcoming = getMovies.filter((item) => {
                if(item.id===3 || item.id === 5 || item.id === 7 || item.id === 9 || item.id === 11 ) {
           item.Release = 'Upcoming'
           return true;
        } 
        return false
    }) 


  const AllMovies = getMovies.filter(item =>
      item.Release !== "New" &&
      item.Release !== "Upcoming" &&
      item.title.toLowerCase().includes(search.toLowerCase()))

  const NewMovie = NewRelease.filter(item => item.title.toLowerCase().includes(search.toLowerCase()))
   
  const UpMovie = Upcoming.filter(item => item.title.toLowerCase().includes(search.toLowerCase()))


    return(
        <>
    <div className="row m-0">
          <Nav search = {search} setSearch={setSearch}/>
    </div>
    <div className="row m-0 pt-5 mt-5">
      <Carousal/>
    </div>
    <p className="text-center display-6 m-5">Lights off. World pause. Your movie begins.</p>
 <div className="container-fluid" >
<div className="bg-dark rounded p-4 mb-4">
{/* ---- All Movies ---- */}
{AllMovies.some(item =>
  item.title.toLowerCase().includes(search.toLowerCase())
) && (
              <span
              className={`brand-text-emboss text-light col-sm ${window.innerWidth < 576 ? 'fs-6' : 'fs-3'}`}       
            >
              Recommented Movies
            </span>
)}
<div className={`movie-grid rounded mb-3 p-0 p-xl-4 p-lg-4 p-md-3 mt-4 mt-lg-0 mt-md-0`}>

   {AllMovies.length!==0?(AllMovies.map(item => (
      <div className="movie-card h-100" key={item._id}
           onClick={() => navigate(`/desc/${item._id}`)}>
        <img src={item.image} className="movie-img " alt="movie" />
        <h5 className="movie-title text-white ">{item.title}</h5>
      </div>) 
    )) : null}
</div>



  {/* ---- New Movies ---- */}
{NewMovie.some(item =>
  item.title.toLowerCase().includes(search.toLowerCase())
) && (
                <span
              className={`brand-text-emboss  text-light  col-sm ${window.innerWidth < 576 ? 'fs-6' : 'fs-3'}`}       
            >
              New Release
            </span>
)}

<div className={`movie-grid rounded mb-3 p-0 p-xl-4 p-lg-4 p-md-3 mt-4 mt-lg-0 mt-md-0`}>
 
    {NewMovie.length!==0?(NewMovie.map(item => ( 
      <div className="movie-card h-100" key={item._id}
           onClick={() => navigate(`/desc/${item._id}`)}>
        <img src={item.image} className="movie-img" alt="movie" />
        <h5 className="movie-title text-white ">{item.title}</h5>
      </div>
    ))) : null}
</div>


  {/* ---- Upcoming Movies ---- */}
{UpMovie.some(item =>
  item.title.toLowerCase().includes(search.toLowerCase())
) && (
                <span
              className={`brand-text-emboss text-light col-sm ${window.innerWidth < 576 ? 'fs-6' : 'fs-3'}`}       
            >
              Upcoming Movies
            </span>
)}


<div className={`movie-grid p-0 p-xl-4 p-lg-4 p-md-3 mt-4 mt-lg-0 mt-md-0 `}>
  {UpMovie.length!==0?(UpMovie.map(item => (
      <div className="movie-card  h-100" key={item._id}
           onClick={() => navigate(`/desc/${item._id}`)}>
        <img src={item.image} className="movie-img" alt="movie" />
        <h5  className=" movie-title text-white ">{item.title}</h5>
      </div>
    ))):null
   }
</div>
</div>
</div>


        </>
    )
}
export default Home