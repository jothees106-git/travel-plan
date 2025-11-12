import {Component} from 'react'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'
// import {FaEye, FaEyeSlash} from 'react-icons/fa'
import {Eye, EyeSlash} from 'iconsax-reactjs'
import './index.css'

class Login extends Component {
  state = {username: '', password: '', passwordVisible: false, errorMsg: ''}

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  renderUserName = () => {
    const {username} = this.state
    return (
      <>
        <label htmlFor="username" className="label">
          Username
        </label>
        <input
          type="text"
          id="username"
          onChange={this.onChangeUsername}
          value={username}
          className="input"
          placeholder="Username"
        />
      </>
    )
  }

  togglePassword = () => {
    this.setState(prev => ({passwordVisible: !prev.passwordVisible}))
  }

  renderPassword = () => {
    const {password, passwordVisible} = this.state
    return (
      <>
        <label htmlFor="password" className="label">
          Password
        </label>
        <div className="password-wrapper">
          <input
            type={passwordVisible ? 'text' : 'password'}
            value={password}
            onChange={e =>
              this.setState({password: e.target.value, errorMsg: ''})
            }
            className="input"
            placeholder="Password"
          />
          <button
            className="eye-icon"
            onClick={this.togglePassword}
            type="button"
          >
            {passwordVisible ? (
              <EyeSlash
                data-testid="show-password"
                size="20"
                varient="Linear"
              />
            ) : (
              <Eye size="20" varient="Linear" />
            )}
          </button>
        </div>
      </>
    )
  }

  onSuccessFunction = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    history.replace('/')
  }

  onFailureFunction = error => {
    this.setState({errorMsg: error})
  }

  onSubmitFunction = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(url, options)
    const data = await response.json()

    if (response.ok === true) {
      this.onSuccessFunction(data.jwt_token)
    } else {
      this.onFailureFunction(data.error_msg)
    }
  }

  render() {
    const {errorMsg} = this.state
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }

    return (
      <div className="login-bg-container">
        <div className="login-container">
          <h1 className="travel-trip">Travel Trip</h1>
          <form className="from-container" onSubmit={this.onSubmitFunction}>
            <div className="input-element-container">
              {this.renderUserName()}
            </div>
            <div className="input-element-container">
              {this.renderPassword()}
            </div>
            {errorMsg && <p className="error-msg">{errorMsg}</p>}
            <div className="login-button-container">
              <button className="login-button" type="submit">
                Login
              </button>
            </div>
          </form>
        </div>
      </div>
    )
  }
}

export default Login
