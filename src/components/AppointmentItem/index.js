import './index.css'

const AppointmentItem = props => {
  const {eachDetail, toggleStar} = props

  const {id, title, DateValue, isLiked} = eachDetail

  const starImage = isLiked
    ? 'https://assets.ccbp.in/frontend/react-js/appointments-app/filled-star-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/appointments-app/star-img.png'
  const starClick = () => {
    toggleStar(id)
  }

  return (
    <li className="liststyle">
      <div className="bgs">
        <div>
          <p>{title}</p>
          <p>{DateValue}</p>
        </div>
        <div className="star">
          <button
            type="button"
            onClick={starClick}
            className="starbutn"
            data-testid="star"
          >
            <img src={starImage} alt="star" />
          </button>
        </div>
      </div>
    </li>
  )
}

export default AppointmentItem
