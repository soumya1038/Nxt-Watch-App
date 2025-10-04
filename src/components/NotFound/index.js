import NextWatchContext from '../../context/NextWatchContext'
import Header from '../Header'
import Navigation from '../Navigation'
import './index.css'

const NotFound = () => (
  <NextWatchContext.Consumer>
    {value => {
      const {isDarkMode} = value
      const NotFoundImgUrl = isDarkMode
        ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-dark-theme-img.png'
        : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png'

      return (
        <div>
          <Header />
          <div className="notfoundcontainer">
            <Navigation />
            <div className="not-found-container">
              <img
                src={NotFoundImgUrl}
                alt="not found"
                className="not-found-img"
              />
              <h1>Page Not Found</h1>
              <p>we are sorry, the page you requested could not be found.</p>
            </div>
          </div>
        </div>
      )
    }}
  </NextWatchContext.Consumer>
)

export default NotFound
