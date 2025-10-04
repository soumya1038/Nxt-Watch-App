import {Link} from 'react-router-dom'

import './index.css'
import NextWatchContext from '../../context/NextWatchContext'
import {GamingVideoCardTitle} from './styledComponents'

const GamingVideoCard = props => (
  <NextWatchContext.Consumer>
    {value => {
      const {isDarkMode} = value

      const {eachVideoDetails} = props
      const {id, thumbnailUrl, title, viewCount} = eachVideoDetails
      console.log(eachVideoDetails)

      return (
        <li className="gaming-videoCard-li-container">
          <Link to={`/videos/${id}`} className="nav-link">
            <div className="gaming-videoCard-details-container">
              <img
                src={thumbnailUrl}
                alt="video thumbnail"
                className="gaming-videoCard-image"
              />
              <GamingVideoCardTitle isDarkMode={isDarkMode}>
                {title}
              </GamingVideoCardTitle>
              <p className="gaming-Watching">{viewCount} Watching Worldwide</p>
            </div>
          </Link>
        </li>
      )
    }}
  </NextWatchContext.Consumer>
)

export default GamingVideoCard
