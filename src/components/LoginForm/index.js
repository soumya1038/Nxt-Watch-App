import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'
import './index.css'
import {
  AppContainer,
  FormContainer,
  LoginLogo,
  InputContainer,
  LoginButton,
  SubmitError,
  InputLabel,
  UserInput,
  CheckboxContainer,
  Checkbox,
  ShowPassword,
} from './styledComponents'

class Login extends Component {
  state = {
    username: '',
    password: '',
    showErrorMsg: false,
    errorMsg: '',
    isChecked: false,
  }

  onUsernameInput = event => this.setState({username: event.target.value})

  onPasswordInput = event => this.setState({password: event.target.value})

  toggleChecked = event => this.setState({isChecked: event.target.checked})

  onSubmitSuccess = jwtToken => {
    const {history} = this.props

    Cookies.set('jwt_token', jwtToken, {
      expires: 30,
    })
    history.replace('/')
  }

  onSubmitFaliure = errorMsg => {
    this.setState({
      showErrorMsg: true,
      errorMsg,
    })
  }

  onSubmitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    // console.log(username)
    // console.log(password)
    const userData = {username, password}
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userData),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    console.log(data)
    if (response.ok === true) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.onSubmitFaliure(data.error_msg)
    }
  }

  render() {
    const {username, password, showErrorMsg, errorMsg, isChecked} = this.state
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to='/' />
    }
    return (
      <AppContainer>
        <FormContainer className='form-container' onSubmit={this.onSubmitForm}>
          <LoginLogo
            src='https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
            alt='website logo'
          />
          <InputLabel htmlFor='username'>USERNAME</InputLabel>
          <UserInput
            id='username'
            type='text'
            value={username}
            placeholder='Username'
            onChange={this.onUsernameInput}
          />
          <InputLabel htmlFor='password'>PASSWORD</InputLabel>
          <UserInput
            id='password'
            type={isChecked ? 'text' : 'password'}
            value={password}
            placeholder='Password'
            onChange={this.onPasswordInput}
          />
          <CheckboxContainer>
            <Checkbox
              id='showPassword'
              type='checkbox'
              checked={isChecked}
              onChange={this.toggleChecked}
            />
            <ShowPassword htmlFor='showPassword'>Show Password</ShowPassword>
          </CheckboxContainer>
          <LoginButton
            type='submit'
            className='login-button'
            style={{color: '#ffffff'}}
          >
            Login
          </LoginButton>
          {showErrorMsg && <SubmitError>*{errorMsg}</SubmitError>}
        </FormContainer>
      </AppContainer>
    )
  }
}

export default Login
