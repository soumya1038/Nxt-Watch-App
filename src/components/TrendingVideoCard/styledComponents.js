import styled from 'styled-components'

export const TrendingVideoCardContainer = styled.div`
  display: flex;
  flex-direction: column;
  background-color: ${props => (props.isDarkMode ? '#0f0f0f' : '#f9f9f9')};
  margin-bottom: 30px;

  @media screen and (min-width: 576px) {
    flex-direction: row;
    align-items: flex-start;
  }
`

export const TrendingVideoCardTitle = styled.p`
  font-family: 'Roboto';
  font-size: 16px;
  color: ${props => (props.isDarkMode ? '#f9f9f9' : '#212121')};
  margin: 0 0 10px 0;
  line-height: 1.4;
  font-weight: 500;

  @media screen and (min-width: 576px) {
    font-size: 18px;
    margin-bottom: 15px;
  }

  @media screen and (min-width: 768px) {
    font-size: 22px;
  }
`
