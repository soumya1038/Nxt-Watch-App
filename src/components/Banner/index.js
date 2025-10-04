import {IoIosClose} from 'react-icons/io'
import './index.css'
import {BannerContainer} from './styledComponents'

const Banner = props => {
  const {showBanner} = props

  const onCloseBanner = () => showBanner()

  return (
    <BannerContainer data-testid="banner">
      <div className="banner-details-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
          alt="nxt watch logo"
          className="banner-website-image"
        />
        <p>Buy Nxt Watch Premium prepaid plans with UPI</p>
        <button type="button">GET IT NOW</button>
      </div>

      <button
        type="button"
        data-testid="close"
        className="banner-close-button"
        onClick={onCloseBanner}
      >
        <IoIosClose size="30px" />
      </button>
    </BannerContainer>
  )
}

export default Banner
