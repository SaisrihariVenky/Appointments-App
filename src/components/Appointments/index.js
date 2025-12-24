import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import {format} from 'date-fns'
import AppointmentItem from '../AppointmentItem'
import './index.css'

class Appointments extends Component {
  state = {InitialList: [], InputDate: '', title: '', starredbutton: false}

  toggleStar = id => {
    const {InitialList} = this.state

    this.setState(prevState => ({
      InitialList: prevState.InitialList.map(each => {
        if (each.id === id) {
          return {...each, isLiked: !each.isLiked}
        }
        return each
      }),
    }))
  }

  starredButtonToggle = () => {
    const {starredbutton} = this.state

    this.setState(prevState => ({
      starredbutton: !prevState.starredbutton,
    }))
  }

  onChangeDate = event => {
    this.setState({InputDate: event.target.value})
  }

  onChangeTitle = event => {
    this.setState({title: event.target.value})
  }

  addAppointment = event => {
    const {InputDate, title} = this.state
    event.preventDefault()
    const DateValue = format(new Date(InputDate), 'dd MMMM yyyy, EEEE')

    const newAppoint = {
      id: uuidv4(),
      title,
      DateValue,
      isLiked: false,
      isStarActive: false,
    }
    this.setState(prevState => ({
      InitialList: [...prevState.InitialList, newAppoint],
      title: '',
      InputDate: '',
    }))
  }

  render() {
    const {InputDate, title, InitialList, starredbutton} = this.state
    const filteredList = starredbutton
      ? InitialList.filter(each => each.isLiked)
      : InitialList

    return (
      <div className="bg">
        <div className="card">
          <div className="upper-bg">
            <div className="input-bg">
              <h1 className="hed">Add Appointment</h1>
              <form onSubmit={this.addAppointment}>
                <label htmlFor="Title">Title</label>
                <input
                  id="Title"
                  type="text"
                  placeholder="Your name"
                  className="input-name"
                  value={title}
                  onChange={this.onChangeTitle}
                />
                <p>DATE</p>
                <input
                  type="date"
                  className="input-name"
                  onChange={this.onChangeDate}
                  value={InputDate}
                />

                <button type="submit" className="buttn">
                  Add
                </button>
              </form>
            </div>

            <div className="image-div">
              <img
                src="https://assets.ccbp.in/frontend/react-js/appointments-app/appointments-img.png"
                alt="appointments"
              />
            </div>
          </div>
          <hr className="seperator" />
          <div className="listhead">
            <div>
              <h1 className="apptext">Appointments</h1>
            </div>
            <div>
              <button
                type="button"
                className={`btn ${starredbutton ? 'Active' : 'inActive'}`}
                onClick={this.starredButtonToggle}
              >
                Starred
              </button>
            </div>
          </div>

          <ul className="listitems">
            {filteredList.map(eachItem => (
              <AppointmentItem
                eachDetail={eachItem}
                key={eachItem.id}
                toggleStar={this.toggleStar}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default Appointments
