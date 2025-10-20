// Write your JS code here
import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'
import './index.css'

class Login extends Component {
  state = {isLogin: false}

  onLoginWithSampleCreds = async () => {
    const userDetails = {username: 'rahul', password: 'rahul@2021'}
    const apiUrl = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const response = await fetch(apiUrl, options)
    const data = await response.json()

    if (response.ok === true) {
      Cookies.set('jwt_token', data.jwtToken, {expires: 30})
      this.props.history.replace('/')
    } else {
      alert('invalid credientials')
    }
  }

  render() {
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }
    return (
      <div className="bg-contaier-login-page">
        <h1 className="login-heading">Please Login</h1>
        <button className="creds-button" onClick={this.onLoginWithSampleCreds}>
          Login with Sample Creds
        </button>
      </div>
    )
  }
}
export default Login
