import {formatDistanceToNow} from 'date-fns'
import {Link} from 'react-router-dom'
import NextWatchContext from '../../context/NextWatchContext'
import './index.css'

const VidowCard = props => {
  const {eachVideoDetails} = props
  const {
    id,
    channel,
    publishedAt,
    thumbnailUrl,
    title,
    viewCount,
  } = eachVideoDetails
  const channelUrl = channel.profile_image_url

  const publishedDate = new Date(publishedAt)
  const currentDate = formatDistanceToNow(
    new Date(
      publishedDate.getFullYear(),
      publishedDate.getMonth() + 1,
      publishedDate.getDate(),
    ),
  )

  return (
    <NextWatchContext.Consumer>
      {value => {
        const {isDarkMode} = value
        return (
          <li className="each-video-card-container">
            <Link to={`/videos/${id}`} className="home-video-card-link">
              <img
                src={thumbnailUrl}
                alt="video thumbnail"
                className="home-video-card-thumbneil"
              />
              <div className="home-video-card-detail-container">
                <img
                  src={channelUrl}
                  alt="channel logo"
                  className="home-video-card-channelUrl"
                />
                <div className="home-video-card-details-container">
                  <p
                    className="hom-video-card-title"
                    style={{color: isDarkMode ? '#f9f9f9' : '#181818'}}
                  >
                    {title}
                  </p>
                  <p className="homr-video-card-channel-name">{channel.name}</p>
                  <ul className="hom-video-card-channel-details-container">
                    <li className="hom-video-card-viewCount">
                      <p>{viewCount} views</p>
                      <div className="hom-video-card-dot" />
                    </li>
                    <li className="hom-video-card-currentDate">
                      <p>{currentDate}</p>
                    </li>
                  </ul>
                </div>
              </div>
            </Link>
          </li>
        )
      }}
    </NextWatchContext.Consumer>
  )
}

export default VidowCard
