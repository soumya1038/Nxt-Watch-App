import {FaMoon} from 'react-icons/fa'
import {BsBrightnessHigh} from 'react-icons/bs'
import {GiHamburgerMenu} from 'react-icons/gi'
import {FiLogOut} from 'react-icons/fi'
import {MdHome, MdPlaylistAdd} from 'react-icons/md'
import {HiFire} from 'react-icons/hi'
import {SiYoutubegaming} from 'react-icons/si'
import {IoMdClose} from 'react-icons/io'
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
  HamburgerMenuButton,
  MobileHeaderContainer,
  DesktopHeaderContainer,
  LogoutIconButton,
  MobileMenuPopup,
  MobileMenuHeader,
  CloseButton,
  MobileNavList,
  MobileNavItem,
  MobileNavLink,
} from './styledComponents'
import NextWatchContext from '../../context/NextWatchContext'

import './index.css'

const Header = props => (
  <NextWatchContext.Consumer>
    {value => {
      const {isDarkMode, toggleDarkMode} = value
      const {location, history} = props
      const onChangeMode = () => {
        toggleDarkMode()
      }

      const onClickLogOut = () => {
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

          {/* Mobile Header */}
          <MobileHeaderContainer>
            <ToggleThemeButton
              data-testid="theme"
              type="button"
              onClick={onChangeMode}
            >
              {isDarkMode ? (
                <BsBrightnessHigh size="25px" color="#ffffff" />
              ) : (
                <FaMoon size="25px" />
              )}
            </ToggleThemeButton>
            <Popup
              modal
              trigger={
                <HamburgerMenuButton type="button" isDarkMode={isDarkMode}>
                  <GiHamburgerMenu
                    size="25px"
                    color={isDarkMode ? '#ffffff' : '#000000'}
                  />
                </HamburgerMenuButton>
              }
              className="popup-content mobile-menu-popup"
            >
              {close => (
                <MobileMenuPopup isDarkMode={isDarkMode}>
                  <MobileMenuHeader>
                    <Link to="/" className="link" onClick={() => close()}>
                      <HeaderLogo src={nextWatchLogoUrl} alt="website logo" />
                    </Link>
                    <CloseButton
                      type="button"
                      onClick={() => close()}
                      isDarkMode={isDarkMode}
                    >
                      <IoMdClose
                        size="25px"
                        color={isDarkMode ? '#ffffff' : '#000000'}
                      />
                    </CloseButton>
                  </MobileMenuHeader>
                  <MobileNavList>
                    <MobileNavItem>
                      <Link to="/" className="nav-link" onClick={() => close()}>
                        <MobileNavLink
                          isDarkMode={isDarkMode}
                          isActive={location.pathname === '/'}
                        >
                          <MdHome size="20px" />
                          Home
                        </MobileNavLink>
                      </Link>
                    </MobileNavItem>
                    <MobileNavItem>
                      <Link
                        to="/trending"
                        className="nav-link"
                        onClick={() => close()}
                      >
                        <MobileNavLink
                          isDarkMode={isDarkMode}
                          isActive={location.pathname === '/trending'}
                        >
                          <HiFire size="20px" />
                          Trending
                        </MobileNavLink>
                      </Link>
                    </MobileNavItem>
                    <MobileNavItem>
                      <Link
                        to="/gaming"
                        className="nav-link"
                        onClick={() => close()}
                      >
                        <MobileNavLink
                          isDarkMode={isDarkMode}
                          isActive={location.pathname === '/gaming'}
                        >
                          <SiYoutubegaming size="20px" />
                          Gaming
                        </MobileNavLink>
                      </Link>
                    </MobileNavItem>
                    <MobileNavItem>
                      <Link
                        to="/saved-videos"
                        className="nav-link"
                        onClick={() => close()}
                      >
                        <MobileNavLink
                          isDarkMode={isDarkMode}
                          isActive={location.pathname === '/saved-videos'}
                        >
                          <MdPlaylistAdd size="20px" />
                          Saved videos
                        </MobileNavLink>
                      </Link>
                    </MobileNavItem>
                  </MobileNavList>
                </MobileMenuPopup>
              )}
            </Popup>
            <Popup
              modal
              trigger={
                <LogoutIconButton type="button" isDarkMode={isDarkMode}>
                  <FiLogOut
                    size="25px"
                    color={isDarkMode ? '#ffffff' : '#000000'}
                  />
                </LogoutIconButton>
              }
              className="popup-content"
            >
              {close => (
                <PopUpContainer isDarkMode={isDarkMode}>
                  <PopupWarning isDarkMode={isDarkMode}>
                    Are you sure, you want to logout?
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
              )}
            </Popup>
          </MobileHeaderContainer>

          {/* Desktop Header */}
          <DesktopHeaderContainer>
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
                    <LogoutButton type="button" isDarkMode={isDarkMode}>
                      Logout
                    </LogoutButton>
                  }
                  className="popup-content"
                >
                  {close => (
                    <PopUpContainer isDarkMode={isDarkMode}>
                      <PopupWarning isDarkMode={isDarkMode}>
                        Are you sure, you want to logout?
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
                  )}
                </Popup>
              </li>
            </HeaderListContainer>
          </DesktopHeaderContainer>
        </NavContainer>
      )
    }}
  </NextWatchContext.Consumer>
)

export default withRouter(Header)
