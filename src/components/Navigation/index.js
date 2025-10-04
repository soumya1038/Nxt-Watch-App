import {Link, withRouter} from 'react-router-dom'
// import {Component} from 'react'
import {MdHome, MdPlaylistAdd} from 'react-icons/md'
import {HiFire} from 'react-icons/hi'
import {SiYoutubegaming} from 'react-icons/si'
import NextWatchContext from '../../context/NextWatchContext'
import {
  NavigationButtonContainer,
  NavigationContainer,
  NavigationButton,
} from './styledComponents'

import './index.css'

const Navigation = props => (
  <NextWatchContext.Consumer>
    {value => {
      const {location} = props
      const currentPath = location.pathname
      const {isDarkMode} = value

      return (
        <NavigationContainer
          isDarkMode={isDarkMode}
          className="navigation-container"
        >
          <ul className="navigation-list-container">
            <li className="navigation-li-container">
              <Link to="/" className="nav-link">
                <NavigationButtonContainer
                  isActive={currentPath === '/'}
                  isDarkMode={isDarkMode}
                >
                  <MdHome />
                  <NavigationButton
                    type="button"
                    isActive={currentPath === '/'}
                    isDarkMode={isDarkMode}
                  >
                    Home
                  </NavigationButton>
                </NavigationButtonContainer>
              </Link>
            </li>
            <li className="navigation-li-container">
              <Link to="/trending" className="nav-link">
                <NavigationButtonContainer
                  isActive={currentPath === '/trending'}
                  isDarkMode={isDarkMode}
                >
                  <HiFire />
                  <NavigationButton
                    type="button"
                    isActive={currentPath === '/trending'}
                    isDarkMode={isDarkMode}
                  >
                    Trending
                  </NavigationButton>
                </NavigationButtonContainer>
              </Link>
            </li>
            <li className="navigation-li-container">
              <Link to="/gaming" className="nav-link">
                <NavigationButtonContainer
                  isActive={currentPath === '/gaming'}
                  isDarkMode={isDarkMode}
                >
                  <SiYoutubegaming />
                  <NavigationButton
                    type="button"
                    isActive={currentPath === '/gaming'}
                    isDarkMode={isDarkMode}
                  >
                    Gaming
                  </NavigationButton>
                </NavigationButtonContainer>
              </Link>
            </li>
            <li className="navigation-li-container">
              <Link to="/saved-videos" className="nav-link">
                <NavigationButtonContainer
                  isActive={currentPath === '/saved-videos'}
                  isDarkMode={isDarkMode}
                >
                  <MdPlaylistAdd />
                  <NavigationButton
                    isActive={currentPath === '/saved-videos'}
                    isDarkMode={isDarkMode}
                    type="button"
                  >
                    Saved videos
                  </NavigationButton>
                </NavigationButtonContainer>
              </Link>
            </li>
          </ul>
          <div className="contact-section">
            <p>CONTACT US</p>
            <div className="contact-logo-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
                alt="facebook logo"
                className="contact-logo"
              />
              <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
                alt="twitter logo"
                className="contact-logo"
              />
              <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
                alt="linkedin logo"
                className="contact-logo"
              />
            </div>
            <p>Enjoy! Now to see your channels and recommendations!</p>
          </div>
        </NavigationContainer>
      )
    }}
  </NextWatchContext.Consumer>
)

export default withRouter(Navigation)
