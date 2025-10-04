import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {HiFire} from 'react-icons/hi'

import Header from '../Header'
import Navigation from '../Navigation'
import NextWatchContext from '../../context/NextWatchContext'
import TrendingVideoCard from '../TrendingVideoCard'
import {
  TrendingBgContainer,
  TrendingHeadingContainer,
  TrendingHeadingLogoContainer,
  TrendingHeadingTitle,
  TrendingFailureViewHeading,
  TrendingFailureViewSubHeading,
} from './styledComponents'

import './index.css'

const trendingRouteApiStatus = {
  inttial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  loading: 'LOADING',
}

class Trending extends Component {
  state = {trendingVideoList: [], apiStatus: trendingRouteApiStatus.inttial}

  componentDidMount = () => {
    this.getTrendingVideo()
  }

  getTrendingVideo = async () => {
    this.setState({apiStatus: trendingRouteApiStatus.loading})
    const url = 'https://apis.ccbp.in/videos/trending'
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok === true) {
      const videoList = data.videos
      const updatedDate = videoList.map(each => ({
        channel: each.channel,
        id: each.id,
        publishedAt: each.published_at,
        thumbnailUrl: each.thumbnail_url,
        title: each.title,
        viewCount: each.view_count,
      }))
      this.setState({
        trendingVideoList: updatedDate,
        apiStatus: trendingRouteApiStatus.success,
      })
    } else {
      this.setState({apiStatus: trendingRouteApiStatus.failure})
    }
  }

  renderSuccessView = () => {
    const {trendingVideoList} = this.state
    return (
      <NextWatchContext.Consumer>
        {value => {
          const {isDarkMode} = value
          return (
            <div className="success-trending-view-container">
              <TrendingHeadingContainer isDarkMode={isDarkMode}>
                <TrendingHeadingLogoContainer isDarkMode={isDarkMode}>
                  <HiFire />
                </TrendingHeadingLogoContainer>
                <TrendingHeadingTitle isDarkMode={isDarkMode}>
                  Trending
                </TrendingHeadingTitle>
              </TrendingHeadingContainer>
              <div>
                <ul className="trending-each-video-card-list-container">
                  {trendingVideoList.map(each => (
                    <TrendingVideoCard eachVideoDetails={each} key={each.id} />
                  ))}
                </ul>
              </div>
            </div>
          )
        }}
      </NextWatchContext.Consumer>
    )
  }

  onRetryClick = () => this.getTrendingVideo()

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
            <TrendingFailureViewHeading isDarkMode={isDarkMode}>
              Oops! Something Went Wrong
            </TrendingFailureViewHeading>
            <TrendingFailureViewSubHeading isDarkMode={isDarkMode}>
              We are having some trouble to complete your request. Please try
              again.
            </TrendingFailureViewSubHeading>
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
            <div className="trending-route-container">
              <Header />
              <div className="trending-video-route-container">
                <Navigation />
                <TrendingBgContainer
                  data-testid="trending"
                  isDarkMode={isDarkMode}
                >
                  {this.renderAllComponents()}
                </TrendingBgContainer>
              </div>
            </div>
          )
        }}
      </NextWatchContext.Consumer>
    )
  }
}

export default Trending
