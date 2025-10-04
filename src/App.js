import {Switch, Route, Redirect} from 'react-router-dom'
import {Component} from 'react'
import NextWatchContext from './context/NextWatchContext'

import LoginForm from './components/LoginForm'
import Home from './components/Home'
import ProtectedRoute from './components/ProtectedRoute'
import VideoItemDetails from './components/VideoItemDetails'
import Trending from './components/Trending'
import Gaming from './components/Gaming'
import SavedVideos from './components/SavedVideos'
import NotFound from './components/NotFound'

import './App.css'

// Replace your code here
class App extends Component {
  state = {
    isDarkMode: false,
    isActiveLike: false,
    isActiveDisLike: false,
    // isVideoSave: false,
    savedVideosList: [],
  }

  toggleDarkMode = () => {
    this.setState(prevState => ({isDarkMode: !prevState.isDarkMode}))
  }

  toggleIsActiveLike = () => {
    this.setState(prevState => ({
      isActiveLike: !prevState.isActiveLike,
      isActiveDisLike: false,
    }))
  }

  toggleIsActiveDisLike = () => {
    this.setState(prevState => ({
      isActiveDisLike: !prevState.isActiveDisLike,
      isActiveLike: false,
    }))
  }

  toggleSaveVideo = videoDetails => {
    const {savedVideosList} = this.state

    const isAlreadySaved = savedVideosList.some(
      video => video.id === videoDetails.id,
    )

    if (isAlreadySaved) {
      this.removeVideoFromSavedList(videoDetails.id)
    } else {
      this.addVideoToSavedList(videoDetails)
    }
  }

  addVideoToSavedList = videoDetails => {
    const {savedVideosList} = this.state

    const isAlreadySaved = savedVideosList.some(
      video => video.id === videoDetails.id,
    )

    if (!isAlreadySaved) {
      this.setState(prevState => ({
        savedVideosList: [...prevState.savedVideosList, videoDetails],
      }))
    }
  }

  removeVideoFromSavedList = videoId => {
    this.setState(prevState => ({
      savedVideosList: prevState.savedVideosList.filter(
        video => video.id !== videoId,
      ),
    }))
  }

  render() {
    const {isDarkMode, isActiveLike, isActiveDisLike, savedVideosList} =
      this.state
    return (
      <NextWatchContext.Provider
        value={{
          isDarkMode,
          toggleDarkMode: this.toggleDarkMode,
          isActiveLike,
          toggleIsActiveLike: this.toggleIsActiveLike,
          isActiveDisLike,
          toggleIsActiveDisLike: this.toggleIsActiveDisLike,

          toggleSaveVideo: this.toggleSaveVideo,
          savedVideosList,
          addVideoToSavedList: this.addVideoToSavedList,
          removeVideoFromSavedList: this.removeVideoFromSavedList,
        }}
      >
        <Switch>
          <Route exact path="/login" component={LoginForm} />
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute
            exact
            path="/videos/:id"
            component={VideoItemDetails}
          />
          <ProtectedRoute exact path="/trending" component={Trending} />
          <ProtectedRoute exact path="/gaming" component={Gaming} />
          <ProtectedRoute exact path="/saved-videos" component={SavedVideos} />
          <Route path="/not-found" component={NotFound} />
          <Redirect to="not-found" />
        </Switch>
      </NextWatchContext.Provider>
    )
  }
}
// <ProtectedRoute exact path="/not-found" component={NotFound} />

export default App


