import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import UserProfile from './components/UserProfile'
import MovieCard from './components/MovieCard'
import styles from './components/darkmode.module.css'

function App() {

const [darkmode, setdarkmode] = useState(true)
const [counter, setCounter] = useState(0)

  const users = [
    {fullname:"Coumba Traoré",birthdate:"04/12/2006",city: "Bamako",status :"Etudiante",courses:"Developpement web"},
    {fullname: "Djeneba Traoré",birthdate:"13/03/2003",city: "Bamako",status :"Architecte",courses:"Architecture"},
    {fullname: "Adama Traoré",birthdate:"22/08/1998",city: "Bamako",status :"Chirurgien",courses:"Medecine"},

  ]
  const [showUsers, setShowUsers] = useState(true)

  const movies= [
    {title:"Titanic",product:"1997"},
    {title:"Inception",product:"2010"},
    {title:"The Dark Knight",product:"2008"},
    {title:"Pulp Fiction",product:"1994"}
  ]
  const [showMovies, setShowMovies] = useState(true)
  return (

   <div className={darkmode ? 'dark' : 'light'}> 

   <button className='darkmode' onClick={() => {setdarkmode(!darkmode)}}>{darkmode ? 'Light Mode' : 'Dark Mode'}</button>
   <div><h1>Users list </h1>
   <h2>Test</h2>
   
   <button className='addbutton' onClick={() => { setCounter(counter + 1) }}>Add</button>
   <button className='removebutton' onClick={() => { setCounter(counter - 1) }}>Remove</button>
   <h2>Count : {counter} </h2>

   <button className='hideusers' onClick={() => setShowUsers(!showUsers)}>{showUsers ? 'Hide users' : 'Show users'} </button>
  </div>


   <div className='info'>
  {
   showUsers && users.map((user,id) => 
    (
        <UserProfile
        key={id}
    fullname={user.fullname}
    birthdate={user.birthdate}
    city={user.city}
    status={user.status}
    courses={user.courses}
    />
    ))
  }
   </div>
   <div className='test'>
    <h1>Movies list </h1>
    
    <button className='hideMovies' onClick={() => setShowMovies(!showMovies)}
> {showMovies ? 'Hide movies' : 'Show movies'}</button>
    </div>
<div className='film'>
    {
  showMovies && movies.map((movie,id) => (
    <MovieCard

    key={id}
    title={movie.title}
    product={movie.product}
    />
  ))
}
</div>
<div className='ex'>
  {
    
  }

</div>
   </div>
  )
}

export default App