import { useState } from 'react'
import './App.css'
import { Header } from './Components/Header/Header'
import { Heading } from './Components/Heading/Heading'
import { Banner } from './Components/Banner/Banner'

import { movies } from "/data.js"


import { MovieItem } from "./Components/NewRelease/MovieItem"


function App() {
  const [movieStatus, setMovieStatus] = useState({
    "name": "Weather With Youa",
    "description": "Corrupt politicians, frenzied nationalists, and other warmongering forces constantly jeopardize the thin veneer of peace between neighboring countries Ostania and Westalis"
  })

  const changeContent = (a) => {
    setMovieStatus(a)
  }

  const myArray = movies.data;
  const movieInfo = myArray.filter((item) => {

    return item.id != 1 ? item : undefined

  }).map((item) => {
    return {
      "img": item.image,
      "episode": "Episode " + item.episode,
      "name": item.movieName,
      "description": item.description
    }
  })



  return (
    <>
      <Header></Header>
      <Heading></Heading>
      <Banner {...movieStatus}></Banner>
      <div className="main_content">
        <p className="heading_1">New Release</p>
        <div className="Movie_list">
          {/* Item 1 */}
          {
            movieInfo.map((item) => {
              return <MovieItem key={item.name} {...item} handleClick={() => { changeContent(item) }} ></MovieItem>
            })
          }
        </div>
      </div>
    </>
  )
}

export default App
