import { movies } from "/data.js"




export function MovieItem(props) {
  return (
    <>
      <div className="movie_item" onClick={props.handleClick}>
        <div className="movie_img">
          <img src={props.img} alt="Error" />
          <span className="movie_episode">{props.episode}</span>
          <div className="movie_item_overlay"></div>
        </div>
        <span className="movie_name">{props.name}</span>
      </div>

    </>
  )
}

