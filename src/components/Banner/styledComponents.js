import styled from 'styled-components'

export const BannerContainer = styled.div`
  background-image: url('https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png');
  background-size: cover;
  background-position: center;
  min-height: 250px;
  padding: 30px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;

  @media screen and (max-width: 768px) {
    min-height: 200px;
    padding: 20px;
  }

  @media screen and (max-width: 576px) {
    min-height: 180px;
    padding: 16px;
  }
`
