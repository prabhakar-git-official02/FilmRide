import { createContext } from "react"
import { useState,useEffect } from "react"
// import Description from './Components/Description.jsx'
//  import Home from './Pages/Home.jsx'
// import {Children } from "react"

export const MyContext = createContext()

function Provider({children}){
  const [movies,setMovies] = useState([])
  const [error,SetError] = useState('')
  console.log(error)
  useEffect( () => {
  const fetchData = async () =>{

      await fetch("https://backend-crud-one.vercel.app/product")
    .then(res => res.json())
    .then(data => setMovies( data.filter((item) => item.id!==21) ))
    .catch(err => SetError(err.message))
    }
    fetchData()
  
  },[])
  movies.filter((item) => {
    item.slots = ['11.00am','2.00pm','6.00pm','10.00pm']
    item.timing = {}
    if(item.id===1 ||  item.id===4 || item.id===7 || item.id===10 || item.id===13 || item.id===16 || item.id===19 || item.id===22 || item.id===25 || item.id===28){
      item.Theatres = ['Sathyam Cinemas','Escape cinemas','PVR VR Mall','AGS Cinemas','Rohini Silver Screen']
       item.timing.elevenAM = 'Available'
       item.timing.twoPM = 'Fast Filling'
       item.timing.sixPM = 'Sold'
       item.timing.tenPM = 'Available'
      return true
    } else if(item.id===2 ||  item.id===5 || item.id===8 || item.id===11 || item.id===14 || item.id===17 || item.id===20 || item.id===23 || item.id===26 || item.id===29){
      item.Theatres = ['Vetri Theatres','Kasi Theatre','Kamala Cinemas','Devi Cinemas','Woodlands Theatre']
       item.timing.elevenAM = 'Sold'
       item.timing.twoPM = 'Fast Filling'
       item.timing.sixPM = 'Fast Filling'
       item.timing.tenPM = 'Available'
      return true
    } else if(item.id===31 ||  item.id===6 || item.id===33 || item.id===12 || item.id===15 || item.id===18 || item.id===21 || item.id===24 || item.id===27 || item.id===30 ||  item.id===3 ||  item.id===32 ||  item.id===9){
      item.Theatres = ['Abirami Cinemas','Anna Theatre','Bharath Cinemas','Gk Cinemas','Sangam Cinemas']
       item.timing.elevenAM = 'Available'
       item.timing.twoPM = 'Available'
       item.timing.sixPM = 'Sold'
       item.timing.tenPM = 'Sold'
      return true
    }
    return false
  })
console.log(movies)
return(
  <>
  <MyContext.Provider value={movies}>
   {children}
  </MyContext.Provider>
  </>
)
}
export default Provider
