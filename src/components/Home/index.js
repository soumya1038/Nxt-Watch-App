import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {IoIosSearch} from 'react-icons/io'

import NextWatchContext from '../../context/NextWatchContext'
import Header from '../Header'
import Banner from '../Banner'
import VidowCard from '../VidowCard'
import Navigation from '../Navigation'
import {
  HomeBgContainer,
  HomeSesarchInput,
  HomeSearchLogo,
  HomeFailureViewHeading,
  HomeFailureViewSubHeading,
} from './styledComponents'
import './index.css'

const homeRouteApiStatus = {
  inttial: 'INITIAL',
  success: 'SUCCESS',
  faliure: 'FAILURE',
  loading: 'LOADING',
}

class Home extends Component {
  state = {
    showBanner: true,
    apiStatus: homeRouteApiStatus.inttial,
    videoList: [],
    input: '',
  }

  componentDidMount = () => {
    this.getHomeData()
  }

  getHomeData = async () => {
    this.setState({apiStatus: homeRouteApiStatus.loading})
    const {input} = this.state
    const homeVideosApiUrl = `https://apis.ccbp.in/videos/all?search=${input}`
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(homeVideosApiUrl, options)
    const data = await response.json()
    console.log(input)
    console.log(data)
    if (response.ok === true) {
      const videoList = data.videos
      const updatedData = videoList.map(each => ({
        channel: each.channel,
        id: each.id,
        publishedAt: each.published_at,
        thumbnailUrl: each.thumbnail_url,
        title: each.title,
        viewCount: each.view_count,
      }))
      this.setState({
        apiStatus: homeRouteApiStatus.success,
        videoList: updatedData,
      })
    } else {
      this.setState({apiStatus: homeRouteApiStatus.faliure})
    }
  }

  onRetryClick = () => this.getHomeData()

  renderNoVideos = () => (
    <NextWatchContext.Consumer>
      {value => {
        const {isDarkMode} = value
        return (
          <div className="failure-view-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
              alt="no videos"
              className="failure-view-image"
            />
            <HomeFailureViewHeading isDarkMode={isDarkMode}>
              No Search results found
            </HomeFailureViewHeading>
            <HomeFailureViewSubHeading isDarkMode={isDarkMode}>
              Try different key words or remove search filter
            </HomeFailureViewSubHeading>
            <button
              type="button"
              onClick={this.onRetryClick}
              className="retry-button"
            >
              Retry
            </button>
          </div>
        )
      }}
    </NextWatchContext.Consumer>
  )

  renderSuccessView = () => {
    const {videoList} = this.state
    // console.log(videoList)
    const listLength = videoList.length

    return listLength === 0 ? (
      this.renderNoVideos()
    ) : (
      <div className="home-success-bg-container">
        <ul className="home-video-list-container">
          {videoList.map(each => (
            <VidowCard eachVideoDetails={each} key={each.id} />
          ))}
        </ul>
      </div>
    )
  }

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
            <HomeFailureViewHeading isDarkMode={isDarkMode}>
              Oops! Something Went Wrong
            </HomeFailureViewHeading>
            <HomeFailureViewSubHeading isDarkMode={isDarkMode}>
              We are having some trouble to complete your request. Please try
              again.
            </HomeFailureViewSubHeading>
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

  // renderBanner = () => {}

  showBanner = () => this.setState({showBanner: false})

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

  onChangeInput = event => this.setState({input: event.target.value})

  onClickSearchButton = () => {
    this.getHomeData()
  }

  render() {
    const {showBanner, input} = this.state
    return (
      <NextWatchContext.Consumer>
        {value => {
          const {isDarkMode} = value
          return (
            <HomeBgContainer data-testid="home" isDarkMode={isDarkMode}>
              <Header />
              <div className="home-video-container">
                <Navigation />

                <div className="home-details-video-container">
                  {showBanner && <Banner showBanner={this.showBanner} />}
                  <div className="home-video-search-input-container">
                    <HomeSesarchInput
                      isDarkMode={isDarkMode}
                      type="search"
                      className="home-video-search-input"
                      placeholder="Search"
                      onChange={this.onChangeInput}
                      value={input}
                    />
                    <HomeSearchLogo
                      type="button"
                      data-testid="searchButton"
                      onClick={this.onClickSearchButton}
                      isDarkMode={isDarkMode}
                    >
                      <IoIosSearch />
                    </HomeSearchLogo>
                  </div>
                  {this.renderAllComponents()}
                </div>
              </div>
            </HomeBgContainer>
          )
        }}
      </NextWatchContext.Consumer>
    )
  }
}

export default Home
