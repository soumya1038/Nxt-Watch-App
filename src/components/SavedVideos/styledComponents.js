import styled from 'styled-components'

export const SavedVideosBgContainer = styled.div`
  background-color: ${props => (props.isDarkMode ? '#0f0f0f' : '#f9f9f9')};
  width: 100%;
  min-height: calc(100vh - 70px);
`

export const SavedVideosHeadingContainer = styled.div`
  display: flex;
  align-items: center;
  background-color: ${props => (props.isDarkMode ? '#181818' : '#f1f1f1')};
  padding: 20px;

  @media screen and (min-width: 768px) {
    padding: 30px 50px;
  }
`

export const SavedVideosNovideosContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  background-color: ${props => (props.isDarkMode ? '#0f0f0f' : '#f9f9f9')};
  padding: 40px 20px;
  min-height: calc(100vh - 70px);
`

export const SavedVideosHeadingLogoContainer = styled.div`
  background-color: ${props => (props.isDarkMode ? '#0f0f0f' : '#e2e8f0')};
  height: 60px;
  width: 60px;
  font-size: 25px;
  border-radius: 50%;
  color: #ff0000;
  margin-right: 15px;
  display: flex;
  align-items: center;
  justify-content: center;

  @media screen and (min-width: 768px) {
    height: 80px;
    width: 80px;
    font-size: 30px;
    margin-right: 20px;
  }
`

export const SavedVideosHeadingTitle = styled.h1`
  font-size: 24px;
  font-family: 'Roboto';
  color: ${props => (props.isDarkMode ? '#f8fafc' : '#231f20')};
  font-weight: bold;
  margin: 0;

  @media screen and (min-width: 768px) {
    font-size: 30px;
  }
`

export const NovideosHeading = styled.h1`
  font-family: 'Roboto';
  font-size: 22px;
  color: ${props => (props.isDarkMode ? '#f9f9f9' : '#212121')};
  text-align: center;
  margin: 20px 0 10px 0;

  @media screen and (min-width: 768px) {
    font-size: 26px;
  }
`

export const NovideosSubHeading = styled.p`
  font-family: 'Roboto';
  font-size: 16px;
  color: ${props => (props.isDarkMode ? '#616e7c' : '#7e858e')};
  text-align: center;
  margin: 0;

  @media screen and (min-width: 768px) {
    font-size: 18px;
  }
`
