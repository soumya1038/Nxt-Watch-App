import styled from 'styled-components'

export const GamingVideoCardTitle = styled.p`
  font-family: 'Roboto';
  font-size: 16px;
  font-weight: 600;
  margin: 0 0 5px 0;
  color: ${props => (props.isDarkMode ? '#f8fafc' : '#212121')};
  line-height: 1.3;

  @media screen and (min-width: 576px) {
    font-size: 17px;
  }

  @media screen and (min-width: 768px) {
    font-size: 18px;
  }
`
