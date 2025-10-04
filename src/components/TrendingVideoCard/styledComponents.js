import styled from 'styled-components'

export const TrendingVideoCardContainer = styled.div`
  display: flex;
  align-items: flex-start;
  margin-top: 50px;
  margin-left: 50px;
  padding-bottom: 50px;
  background-color: ${props => (props.isDarkMode ? '#0f0f0f ' : '#f9f9f9')};`

export const TrendingVideoCardTitle = styled.p`
  font-family: Roboto;
  font-size: 23px;
  color: ${props => (props.isDarkMode ? '#f9f9f9' : '#212121')};`
