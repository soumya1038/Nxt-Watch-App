import styled from 'styled-components/macro'

export const NavigationContainer = styled.div`
  background-color: ${props => (props.isDarkMode ? '#212121' : '#f9f9f9')};
  display: none;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  min-height: 100vh;
  width: 250px;
  min-width: 250px;
  padding: 20px 0;

  @media screen and (min-width: 768px) {
    display: flex;
  }
`

export const NavigationButtonContainer = styled.div`
  color: ${props => (props.isActive ? '#ff0000' : '#606060')};
  display: flex;
  align-items: center;
  font-size: 25px;
  background-color: ${props => {
    if (props.isActive) {
      return props.isDarkMode ? '#383838' : '#f1f5f9'
    }
    return props.isDarkMode ? '#212121' : '#f9f9f9'
  }};
  width: 100%;
  padding-left: 20px;
  // padding-top: 14px;
  // padding-bottom: 14px;
  cursor: pointer;
  border-radius: 4px;
`

export const NavigationButton = styled.p`
  color: ${props => {
    if (props.isActive) {
      return props.isDarkMode ? '#f8fafc' : '#0f0f0f'
    }
    return props.isDarkMode ? '#cccccc' : '#606060'
  }};
  font-size: 20px;
  font-family: Roboto;
  font-weight: ${props => (props.isActive ? 700 : 'normal')};
  border: none;
  outline: none;
  margin-left: 25px;
  background-color: transparent;
`
