import {Component} from 'react'
import {HiFire} from 'react-icons/hi'

import NextWatchContext from '../../context/NextWatchContext'
import Header from '../Header'
import Navigation from '../Navigation'
import TrendingVideoCard from '../TrendingVideoCard'
import './index.css'
import {
  SavedVideosBgContainer,
  SavedVideosHeadingContainer,
  SavedVideosHeadingLogoContainer,
  SavedVideosHeadingTitle,
  SavedVideosNovideosContainer,
  NovideosHeading,
  NovideosSubHeading,
} from './styledComponents'

class SavedVideos extends Component {
  render() {
    return (
      <NextWatchContext.Consumer>
        {value => {
          const {savedVideosList, isDarkMode} = value
          console.log(savedVideosList)
          const isEmpty = savedVideosList.length === 0
          return (
            <SavedVideosBgContainer
              data-testid="savedVideos"
              isDarkMode={isDarkMode}
            >
              <Header />
              <div className="trending-video-container">
                <Navigation />
                {isEmpty && (
                  <SavedVideosNovideosContainer
                    isDarkMode={isDarkMode}
                    className="trending-heading-container"
                  >
                    <img
                      src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
                      alt="no saved videos"
                      className="novideos-image"
                    />
                    <NovideosHeading isDarkMode={isDarkMode}>
                      No saved videos found
                    </NovideosHeading>
                    <NovideosSubHeading isDarkMode={isDarkMode}>
                      You can save your videos while watching them
                    </NovideosSubHeading>
                  </SavedVideosNovideosContainer>
                )}
                {!isEmpty && (
                  <div className="success-view-container">
                    <SavedVideosHeadingContainer
                      isDarkMode={isDarkMode}
                      className="trending-heading-container"
                    >
                      <SavedVideosHeadingLogoContainer isDarkMode={isDarkMode}>
                        <HiFire />
                      </SavedVideosHeadingLogoContainer>
                      <SavedVideosHeadingTitle isDarkMode={isDarkMode}>
                        Saved Videos
                      </SavedVideosHeadingTitle>
                    </SavedVideosHeadingContainer>
                    <ul>
                      {savedVideosList.map(each => (
                        <TrendingVideoCard
                          eachVideoDetails={each}
                          key={each.id}
                        />
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </SavedVideosBgContainer>
          )
        }}
      </NextWatchContext.Consumer>
    )
  }
}

export default SavedVideos
