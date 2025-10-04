import styled from 'styled-components'

export const GamingVideoCardTitle = styled.p`
  font-family: Roboto;
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 10px;
  color: ${props => (props.isDarkMode ? '#f8fafc' : '#212121')};
`
