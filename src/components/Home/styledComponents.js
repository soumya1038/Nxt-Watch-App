import styled from 'styled-components'

export const HomeBgContainer = styled.div`
  background-color: ${props => (props.isDarkMode ? '#181818' : '#f9f9f9')};
`

export const HomeSesarchInput = styled.input`
  outline: none;
  height: 35px;
  flex: 1;
  max-width: 330px;
  padding: 0 12px;
  border: 1px solid;
  color: ${props => (props.isDarkMode ? '#ffffff' : '#181818')};
  border-color: ${props => (props.isDarkMode ? '#424242' : '#cccccc')};
  background-color: ${props => (props.isDarkMode ? '#181818' : '#ffffff')};
  font-family: Roboto;
  font-size: 14px;
  border-right: none;

  &::placeholder {
    color: ${props => (props.isDarkMode ? '#909090' : '#7e858e')};
  }

  &:focus {
    border-color: ${props => (props.isDarkMode ? '#3b82f6' : '#3b82f6')};
  }
`

export const HomeSearchLogo = styled.button`
  height: 35px;
  width: 70px;
  padding: 0;
  color: #606060;
  font-size: 18px;
  border: 1px solid;
  display: flex;
  cursor: pointer;
  align-items: center;
  justify-content: center;
  border-color: ${props => (props.isDarkMode ? '#424242' : '#cccccc')};
  background-color: ${props => (props.isDarkMode ? '#313131' : '#f4f4f4')};
  border-left: none;

  &:hover {
    background-color: ${props => (props.isDarkMode ? '#424242' : '#e2e8f0')};
  }

  &:active {
    background-color: ${props => (props.isDarkMode ? '#4a5568' : '#cbd5e1')};
  }
`

export const HomeFailureViewHeading = styled.h1`
  font-family: Roboto;
  font-size: 26px;
  color: ${props => (props.isDarkMode ? '#f9f9f9' : '#212121')};
`

export const HomeFailureViewSubHeading = styled.p`
  font-family: Roboto;
  font-size: 18px;
  margin-bottom: 20px;
  color: ${props => (props.isDarkMode ? '#616e7c' : '#7e858e')};
`
