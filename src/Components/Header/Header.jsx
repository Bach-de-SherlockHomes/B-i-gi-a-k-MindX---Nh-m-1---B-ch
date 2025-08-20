import hinhanh from "../../img/Anonime.svg"
import "./Header.css"
import { movies } from "../../../data"

export function Header() {
  return (
    <>
      <div className="main_content">
        <div className="header">
          <img src={hinhanh} alt="Error" />
          <span>Home</span>
          <span>List anime</span>
          <input type="text" className="headerInput" placeholder="Search anime or movie" />
        </div>
      </div>


    </>
  )
}