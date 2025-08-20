import "./Banner.css"

export function Banner(props) {
  return (
    <>
      <div className="main_content">
        <div className="banner">
          <div className="banner_overlay">
            <div className="banner_content">
              <p className="banner_heading">{props.name}</p>
              <p className="banner_desc"> {props.description} </p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}