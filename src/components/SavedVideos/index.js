import {Component} from 'react'
import {MdPlaylistAdd} from 'react-icons/md'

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
            <div className="saved-videos-route-container">
              <Header />
              <div className="saved-videos-video-route-container">
                <Navigation />
                <SavedVideosBgContainer
                  data-testid="savedVideos"
                  isDarkMode={isDarkMode}
                >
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
                    <div className="success-saved-videos-view-container">
                      <SavedVideosHeadingContainer
                        isDarkMode={isDarkMode}
                        className="trending-heading-container"
                      >
                        <SavedVideosHeadingLogoContainer
                          isDarkMode={isDarkMode}
                        >
                          <MdPlaylistAdd />
                        </SavedVideosHeadingLogoContainer>
                        <SavedVideosHeadingTitle isDarkMode={isDarkMode}>
                          Saved Videos
                        </SavedVideosHeadingTitle>
                      </SavedVideosHeadingContainer>
                      <div style={{padding: '20px'}}>
                        <ul className="saved-videos-each-video-card-list-container">
                          {savedVideosList.map(each => (
                            <TrendingVideoCard
                              eachVideoDetails={each}
                              key={each.id}
                            />
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </SavedVideosBgContainer>
              </div>
            </div>
          )
        }}
      </NextWatchContext.Consumer>
    )
  }
}

export default SavedVideos
