import {formatDistanceToNow} from 'date-fns'
import {Link} from 'react-router-dom'

import NextWatchContext from '../../context/NextWatchContext'
import './index.css'
import {
  TrendingVideoCardContainer,
  TrendingVideoCardTitle,
} from './styledComponents'

const TrendingVideoCard = props => (
  <NextWatchContext.Consumer>
    {value => {
      const {isDarkMode} = value

      const {eachVideoDetails} = props
      const {
        id,
        publishedAt,
        thumbnailUrl,
        title,
        viewCount,
        channel,
      } = eachVideoDetails

      const publishedDate = new Date(publishedAt)
      const currentDate = formatDistanceToNow(
        new Date(
          publishedDate.getFullYear(),
          publishedDate.getMonth() + 1,
          publishedDate.getDate(),
        ),
      )

      return (
        <li className="trending-li-container">
          <TrendingVideoCardContainer isDarkMode={isDarkMode}>
            <Link to={`/videos/${id}`} className="nav-link">
              <img
                src={thumbnailUrl}
                alt="video thumbnail"
                className="trending-video-card-image"
              />
              <div className="trending-video-card-content">
                <TrendingVideoCardTitle isDarkMode={isDarkMode}>
                  {title}
                </TrendingVideoCardTitle>
                <p className="trending-video-card-channel-name">
                  {channel.name}
                </p>
                <ul className="hom-video-card-channel-details-container">
                  <li className="hom-video-card-viewCount">
                    <p>{viewCount} views</p>
                    <hr className="hom-video-card-dot" />
                  </li>
                  <li className="hom-video-card-currentDate">
                    <p>{currentDate}</p>
                  </li>
                </ul>
              </div>
            </Link>
          </TrendingVideoCardContainer>
        </li>
      )
    }}
  </NextWatchContext.Consumer>
)

export default TrendingVideoCard
