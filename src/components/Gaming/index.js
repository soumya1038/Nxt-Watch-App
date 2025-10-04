import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {SiYoutubegaming} from 'react-icons/si'

import Header from '../Header'
import Navigation from '../Navigation'
import NextWatchContext from '../../context/NextWatchContext'
import GamingVideoCard from '../GamingVideoCard'
import {
  GamingBgContainer,
  GamingHeadingContainer,
  GamingHeadingLogoContainer,
  GamingHeadingTitle,
  GamingFailureViewHeading,
  GamingFailureViewSubHeading,
} from './styledComponents'

import './index.css'

const gamingRouteApiStatus = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  loading: 'LOADING',
}

class Gaming extends Component {
  state = {gamingVideoList: [], apiStatus: gamingRouteApiStatus.initial}

  componentDidMount = () => {
    this.getGamingVideo()
  }

  getGamingVideo = async () => {
    this.setState({apiStatus: gamingRouteApiStatus.loading})
    const url = 'https://apis.ccbp.in/videos/gaming'
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    }
    const response = await fetch(url, options)
    const data = await response.json()
    // console.log(data)
    if (response.ok === true) {
      const videoList = data.videos
      const updatedDate = videoList.map(each => ({
        id: each.id,
        thumbnailUrl: each.thumbnail_url,
        title: each.title,
        viewCount: each.view_count,
      }))
      this.setState({
        gamingVideoList: updatedDate,
        apiStatus: gamingRouteApiStatus.success,
      })
    } else {
      this.setState({apiStatus: gamingRouteApiStatus.failure})
    }
  }

  renderSuccessView = () => {
    const {gamingVideoList} = this.state
    return (
      <NextWatchContext.Consumer>
        {value => {
          const {isDarkMode} = value
          return (
            <div className="success-gaming-view-container">
              <GamingHeadingContainer isDarkMode={isDarkMode}>
                <GamingHeadingLogoContainer isDarkMode={isDarkMode}>
                  <SiYoutubegaming />
                </GamingHeadingLogoContainer>
                <GamingHeadingTitle isDarkMode={isDarkMode}>
                  Gaming
                </GamingHeadingTitle>
              </GamingHeadingContainer>

              <ul className="gaming-each-video-card-list-container">
                {gamingVideoList.map(each => (
                  <GamingVideoCard eachVideoDetails={each} key={each.id} />
                ))}
              </ul>
            </div>
          )
        }}
      </NextWatchContext.Consumer>
    )
  }

  onRetryClick = () => this.getGamingVideo()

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
            <div className="gaming-route-container">
              <Header />
              <div className="gaming-video-route-container">
                <Navigation />
                <GamingBgContainer data-testid="gaming" isDarkMode={isDarkMode}>
                  {this.renderAllComponents()}
                </GamingBgContainer>
              </div>
            </div>
          )
        }}
      </NextWatchContext.Consumer>
    )
  }
}

export default Gaming
