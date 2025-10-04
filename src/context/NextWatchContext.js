import React from 'react'

const NextWatchContext = React.createContext({
  isDarkMode: false,
  toggleDarkMode: () => {},
  isActiveLike: false,
  toggleIsActiveLike: () => {},
  isActiveDisLike: false,
  toggleIsActiveDisLike: () => {},
  // isVideoSave: false,
  toggleSaveVideo: () => {},
  savedVideosList: [],
  addVideoToSavedList: () => {},
  removeVideoFromSavedList: () => {},
})

export default NextWatchContext
