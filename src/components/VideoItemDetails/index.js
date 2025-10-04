import {withRouter} from 'react-router-dom'
import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import ReactPlayer from 'react-player'
import {formatDistanceToNow} from 'date-fns'
import {BiDislike, BiLike} from 'react-icons/bi'
import {MdPlaylistAdd} from 'react-icons/md'

import './index.css'
import Header from '../Header'
import Navigation from '../Navigation'
import NextWatchContext from '../../context/NextWatchContext'
import {
  GamingFailureViewHeading,
  GamingFailureViewSubHeading,
  VideoItemDetailsContainer,
  VideoItemDetailsLike,
  VideoItemDetailsDisLike,
  VideoItemDetailsSave,
  ChannelName,
  SubscriberCount,
  VideoDescription,
  VideoTitle,
} from './styledComponents'

const videoDetailsRouteApiStatus = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  loading: 'LOADING',
}

class VideoItemDetails extends Component {
  state = {videoDetails: {}, apiStatus: videoDetailsRouteApiStatus.initial}

  componentDidMount = () => {
    this.getVideoDetails()
  }

  getVideoDetails = async () => {
    this.setState({apiStatus: videoDetailsRouteApiStatus.loading})
    const {match} = this.props
    const {params} = match
    const {id} = params
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/videos/${id}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(url, options)
    const data = await response.json()
    console.log(data)
    if (response.ok === true) {
      const videoDetails = data.video_details
      const updatedData = {
        channel: videoDetails.channel,
        description: videoDetails.description,
        id: videoDetails.id,
        publishedAt: videoDetails.published_at,
        thumbnailUrl: videoDetails.thumbnail_url,
        title: videoDetails.title,
        viewCount: videoDetails.view_count,
        videoUrl: videoDetails.video_url,
      }
      this.setState({
        videoDetails: updatedData,
        apiStatus: videoDetailsRouteApiStatus.success,
      })
      // console.log(updatedData)
    } else {
      this.setState({apiStatus: videoDetailsRouteApiStatus.failure})
    }
  }

  renderSuccessView = () => (
    <NextWatchContext.Consumer>
      {value => {
        const {
          isActiveLike,
          toggleIsActiveLike,
          isActiveDisLike,
          toggleIsActiveDisLike,
          toggleSaveVideo,
          savedVideosList,
        } = value

        const {videoDetails} = this.state
        const {
          videoUrl,
          title,
          viewCount,
          publishedAt,
          channel,
          description,
        } = videoDetails
        const publishedDate = new Date(publishedAt)
        const currentDate = formatDistanceToNow(
          new Date(
            publishedDate.getFullYear(),
            publishedDate.getMonth() + 1,
            publishedDate.getDate(),
          ),
        )
        const onClickLike = () => {
          toggleIsActiveLike()
        }
        const onClickDisLike = () => {
          toggleIsActiveDisLike()
        }
        const onSaveVideo = () => {
          toggleSaveVideo(videoDetails)
        }

        const isVideoSaved = savedVideosList.some(
          video => video.id === videoDetails.id,
        )
        console.log(isVideoSaved)
        const saveButtonText = isVideoSaved ? 'Saved' : 'Save'

        return (
          <div className="videoItemDetails-success-container">
            <div className="video-player-container">
              <ReactPlayer url={videoUrl} width="100%" height="100%" controls />
            </div>
            <div className="video-details-content">
              <VideoTitle isDarkMode={value.isDarkMode}>{title}</VideoTitle>
              <div className="video-stats-actions">
                <div className="video-stats">
                  <span className="view-count">{viewCount} views</span>
                  <span className="dot">•</span>
                  <span className="published-date">{currentDate} ago</span>
                </div>
                <div className="video-actions">
                  <VideoItemDetailsLike
                    type="button"
                    onClick={onClickLike}
                    isActiveLike={isActiveLike}
                  >
                    <BiLike size={20} />
                    Like
                  </VideoItemDetailsLike>
                  <VideoItemDetailsDisLike
                    type="button"
                    isActiveDisLike={isActiveDisLike}
                    onClick={onClickDisLike}
                  >
                    <BiDislike size={20} />
                    Dislike
                  </VideoItemDetailsDisLike>
                  <VideoItemDetailsSave
                    type="button"
                    isVideoSaved={isVideoSaved}
                    onClick={onSaveVideo}
                  >
                    <MdPlaylistAdd size={20} />
                    {saveButtonText}
                  </VideoItemDetailsSave>
                </div>
              </div>
              <hr className="divider" />
              <div className="channel-info">
                <img
                  src={channel.profile_image_url}
                  alt="channel logo"
                  className="channel-logo"
                />
                <div className="channel-details">
                  <ChannelName isDarkMode={value.isDarkMode}>
                    {channel.name}
                  </ChannelName>
                  <SubscriberCount isDarkMode={value.isDarkMode}>
                    {channel.subscriber_count} subscribers
                  </SubscriberCount>
                  <VideoDescription isDarkMode={value.isDarkMode}>
                    {description}
                  </VideoDescription>
                </div>
              </div>
            </div>
          </div>
        )
      }}
    </NextWatchContext.Consumer>
  )

  onRetryClick = () => this.getVideoDetails()

  renderFailureView = () => (
    <NextWatchContext.Consumer>
      {value => {
        const {isDarkMode} = value
        const imgUrl = isDarkMode
          ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
          : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'

        return (
          <div className="failure-view-container">
            <img
              src={imgUrl}
              alt="failure view"
              className="failure-view-image"
            />
            <GamingFailureViewHeading isDarkMode={isDarkMode}>
              Oops! Something Went Wrong
            </GamingFailureViewHeading>
            <GamingFailureViewSubHeading isDarkMode={isDarkMode}>
              We are having some trouble to complete your request. Please try
              again.
            </GamingFailureViewSubHeading>
            <button
              type="button"
              className="retry-button"
              onClick={this.onRetryClick}
            >
              Retry
            </button>
          </div>
        )
      }}
    </NextWatchContext.Consumer>
  )

  renderLoadingView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderAllComponents = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case 'SUCCESS':
        return this.renderSuccessView()
      case 'FAILURE':
        return this.renderFailureView()
      case 'LOADING':
        return this.renderLoadingView()
      default:
        return null
    }
  }

  render() {
    return (
      <NextWatchContext.Consumer>
        {value => {
          const {isDarkMode} = value
          return (
            <div className="video-item-details-route-container">
              <Header />
              <div className="video-item-details-video-route-container">
                <Navigation />
                <VideoItemDetailsContainer
                  isDarkMode={isDarkMode}
                  data-testid="videoItemDetails"
                >
                  {this.renderAllComponents()}
                </VideoItemDetailsContainer>
              </div>
            </div>
          )
        }}
      </NextWatchContext.Consumer>
    )
  }
}

export default withRouter(VideoItemDetails)
