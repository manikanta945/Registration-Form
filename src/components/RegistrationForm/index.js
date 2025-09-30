// Write your JS code here
import './index.css'
import {Component} from 'react'

class RegistrationForm extends Component {
  state = {
    error1: false,
    error2: false,
    firstName: '',
    lastName: '',
    isSubmited: true,
  }

  eventHandler1 = () => {
    const {firstName} = this.state
    if (firstName === '') {
      this.setState({error1: true})
    } else {
      this.setState({error1: false})
    }
  }

  eventHandler2 = () => {
    const {lastName} = this.state
    if (lastName === '') {
      this.setState({error2: true})
    } else {
      this.setState({error2: false})
    }
  }

  submitForm = event => {
    event.preventDefault()

    const {firstName, lastName} = this.state
    const error1 = firstName === ''
    const error2 = lastName === ''
    this.setState({
      error1,
      error2,
      isSubmited: !!(error1 || error2),
    })
  }

  resetbtn = () => {
    this.setState({
      error1: false,
      error2: false,
      firstName: '',
      lastName: '',
      isSubmited: true,
    })
  }

  ChangeEvent1 = event => {
    this.setState({firstName: event.target.value})
  }

  ChangeEvent2 = event => {
    this.setState({lastName: event.target.value})
  }

  render() {
    const {error1, error2, isSubmited} = this.state

    const classColor1 = error1 ? 'bg-red' : null
    const classColor2 = error2 ? 'bg-red' : null
    return (
      <div className="container">
        <h1>Registration</h1>
        {isSubmited ? (
          <form className="Registration-container" onSubmit={this.submitForm}>
            <label htmlFor="first-name">FIRST NAME</label>
            <br />
            <input
              onBlur={this.eventHandler1}
              onChange={this.ChangeEvent1}
              id="first-name"
              type="text"
              placeholder="First name"
              className={classColor1}
            />
            {error1 ? <p className="red">Required</p> : null}
            <br />

            <label htmlFor="last-name">LAST NAME</label>
            <br />
            <input
              onBlur={this.eventHandler2}
              onChange={this.ChangeEvent2}
              id="last-name"
              type="text"
              placeholder="Last name"
              className={classColor2}
            />
            {error2 ? <p className="red">Required</p> : null}
            <br />
            <br />
            <button type="submit" className="btn">
              Submit
            </button>
          </form>
        ) : (
          <div className="login-submit">
            <img
              src="https://assets.ccbp.in/frontend/react-js/success-icon-img.png"
              alt="success"
            />
            <p>Submitted Successfully</p>
            <button type="button" onClick={this.resetbtn}>
              Submit Another Response
            </button>
          </div>
        )}
      </div>
    )
  }
}
export default RegistrationForm
