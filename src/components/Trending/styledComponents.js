import styled from 'styled-components'

export const TrendingBgContainer = styled.div`
  background-color: ${props => (props.isDarkMode ? '#0f0f0f ' : '#f9f9f9')};`

export const TrendingHeadingContainer = styled.div`
  display: flex;
  align-items: center;
  background-color:${props => (props.isDarkMode ? '#181818' : '#f1f1f1')};
  padding-top: 20px;
  padding-bottom: 20px;
  padding-left: 100px;`

export const TrendingHeadingLogoContainer = styled.div`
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

export const TrendingHeadingTitle = styled.h1`
  font-size: 30px;
  font-family: Roboto;
  color: ${props => (props.isDarkMode ? '#f8fafc' : '#231f20')};
  font-weight: bold;`

export const TrendingFailureViewHeading = styled.h1`
  font-family: Roboto;
  font-size: 26px;
  color: ${props => (props.isDarkMode ? '#f9f9f9' : '#212121')};
`

export const TrendingFailureViewSubHeading = styled.h1`
  font-family: Roboto;
  font-size: 18px;
margin-bottom: 20px;
  color: ${props => (props.isDarkMode ? '#616e7c' : '#7e858e')};
`
