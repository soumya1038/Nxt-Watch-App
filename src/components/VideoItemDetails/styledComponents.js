import styled from 'styled-components'

export const VideoItemDetailsContainer = styled.div`
  background-color: ${props => (props.isDarkMode ? '#0f0f0f' : '#f9f9f9')};
  width: 100%;
  min-height: calc(100vh - 70px);
  padding: 20px;

  @media screen and (min-width: 768px) {
    padding: 30px;
  }
`

export const GamingHeadingContainer = styled.div`
  display: flex;
  align-items: center;
  background-color: ${props => (props.isDarkMode ? '#181818' : '#f1f1f1')};
  padding-top: 20px;
  padding-bottom: 20px;
  padding-left: 100px;
`

export const GamingHeadingLogoContainer = styled.div`
  background-color: ${props => (props.isDarkMode ? '#0f0f0f' : '#e2e8f0')};
  height: 80px;
  width: 80px;
  padding: 25px;
  font-size: 30px;
  border-radius: 100%;
  color: #ff0000;
  margin-right: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
`

export const GamingHeadingTitle = styled.h1`
  font-size: 30px;
  font-family: Roboto;
  color: ${props => (props.isDarkMode ? '#f8fafc' : '#231f20')};
  font-weight: bold;
`

export const GamingFailureViewHeading = styled.h1`
  font-family: Roboto;
  font-size: 26px;
  color: ${props => (props.isDarkMode ? '#f9f9f9' : '#212121')};
`

export const GamingFailureViewSubHeading = styled.h1`
  font-family: Roboto;
  font-size: 18px;
  margin-bottom: 20px;
  color: ${props => (props.isDarkMode ? '#616e7c' : '#7e858e')};
`
export const VideoItemDetailsLike = styled.button`
  font-family: 'Roboto';
  font-size: 14px;
  color: ${props => (props.isActiveLike ? '#2563eb' : '#64748b')};
  background-color: transparent;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 8px 12px;

  @media screen and (min-width: 768px) {
    font-size: 16px;
  }
`

export const VideoItemDetailsDisLike = styled.button`
  font-family: 'Roboto';
  font-size: 14px;
  color: ${props => (props.isActiveDisLike ? '#2563eb' : '#64748b')};
  background-color: transparent;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 8px 12px;

  @media screen and (min-width: 768px) {
    font-size: 16px;
  }
`

export const VideoItemDetailsSave = styled.button`
  font-family: 'Roboto';
  font-size: 14px;
  color: ${props => (props.isVideoSaved ? '#2563eb' : '#64748b')};
  background-color: transparent;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 8px 12px;

  @media screen and (min-width: 768px) {
    font-size: 16px;
  }
`

export const ChannelName = styled.h3`
  font-family: 'Roboto';
  font-size: 14px;
  font-weight: 600;
  margin: 0 0 5px 0;
  color: ${props => (props.isDarkMode ? '#ffffff' : '#212121')};

  @media screen and (min-width: 768px) {
    font-size: 16px;
  }
`

export const SubscriberCount = styled.p`
  font-family: 'Roboto';
  font-size: 12px;
  color: #616e7c;
  margin: 0 0 10px 0;

  @media screen and (min-width: 768px) {
    font-size: 14px;
    margin-bottom: 15px;
  }
`

export const VideoDescription = styled.p`
  font-family: 'Roboto';
  font-size: 14px;
  line-height: 1.5;
  margin: 0;
  color: ${props => (props.isDarkMode ? '#cccccc' : '#475569')};

  @media screen and (min-width: 768px) {
    font-size: 15px;
  }
`

export const VideoTitle = styled.h1`
  font-family: 'Roboto';
  font-size: 16px;
  font-weight: 500;
  margin: 0 0 10px 0;
  line-height: 1.4;
  color: ${props => (props.isDarkMode ? '#ffffff' : '#212121')};

  @media screen and (min-width: 576px) {
    font-size: 18px;
  }

  @media screen and (min-width: 768px) {
    font-size: 20px;
    margin-bottom: 15px;
  }
`
