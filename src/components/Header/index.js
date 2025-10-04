import {FaMoon} from 'react-icons/fa'
import {BsBrightnessHigh} from 'react-icons/bs'
import {withRouter, Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import Popup from 'reactjs-popup'

import 'reactjs-popup/dist/index.css'
import {
  NavContainer,
  HeaderLogo,
  HeaderListContainer,
  LogoutButton,
  ProfileLogo,
  ToggleThemeButton,
  ConfirmButton,
  PopUpContainer,
  CancelButton,
  PopupWarning,
  ButtonContainer,
} from './styledComponents'
import NextWatchContext from '../../context/NextWatchContext'

import './index.css'

const Header = props => (
  <NextWatchContext.Consumer>
    {value => {
      const {isDarkMode, toggleDarkMode} = value
      const onChangeMode = () => {
        toggleDarkMode()
      }

      const onClickLogOut = () => {
        const {history} = props
        Cookies.remove('jwt_token')
        history.replace('/login')
      }

      const nextWatchLogoUrl = isDarkMode
        ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
        : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'

      return (
        <NavContainer isDarkMode={isDarkMode}>
          <Link to="/" className="link">
            <HeaderLogo src={nextWatchLogoUrl} alt="website logo" />
          </Link>

          <HeaderListContainer>
            <li>
              <ToggleThemeButton
                data-testid="theme"
                type="button"
                onClick={onChangeMode}
              >
                {isDarkMode ? (
                  <BsBrightnessHigh size="30px" color="#ffffff" />
                ) : (
                  <FaMoon size="30px" />
                )}
              </ToggleThemeButton>
            </li>
            <li>
              <ProfileLogo
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
                alt="profile"
              />
            </li>
            <li>
              <Popup
                modal
                trigger={
                  <LogoutButton
                    type="button"
                    isDarkMode={isDarkMode}
                    backgroundColor="transperent"
                  >
                    Logout
                  </LogoutButton>
                }
                className="popup-content"
              >
                {close => (
                  <>
                    <PopUpContainer isDarkMode={isDarkMode}>
                      <PopupWarning isDarkMode={isDarkMode}>
                        Are you sure, you want to logout
                      </PopupWarning>
                      <ButtonContainer>
                        <CancelButton
                          type="button"
                          isDarkMode={isDarkMode}
                          onClick={() => close()}
                        >
                          Cancel
                        </CancelButton>
                        <ConfirmButton
                          type="button"
                          isDarkMode={isDarkMode}
                          onClick={onClickLogOut}
                        >
                          Confirm
                        </ConfirmButton>
                      </ButtonContainer>
                    </PopUpContainer>
                  </>
                )}
              </Popup>
            </li>
          </HeaderListContainer>
        </NavContainer>
      )
    }}
  </NextWatchContext.Consumer>
)

export default withRouter(Header)
