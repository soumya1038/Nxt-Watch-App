import styled from 'styled-components'

export const HomeBgContainer = styled.div`
  background-color: ${props => (props.isDarkMode ? '#181818' : '#f9f9f9')};`

export const HomeSesarchInput = styled.input`
  outline: none;
  height: 35px;
  width: 330px;
  padding-left: 10px;
  border: solid 1px;
  color: ${props => (props.isDarkMode ? '#ffffff' : '#181818')};
  border-color: ${props => (props.isDarkMode ? '#424242' : '#cccccc')};
  background-color: ${props => (props.isDarkMode ? '#181818' : '#f9f9f9')};`

export const HomeSearchLogo = styled.button`
  height: 35px;
  width: 70px;
  padding: 8px;
  color: #606060;
  font-size: 20px;
  border: solid 1px;
  display: flex;
  cursor: pointer;
  align-items: center;
  justify-content: center;
  border-color: ${props => (props.isDarkMode ? '#424242' : '#cccccc')};
  background-color: ${props => (props.isDarkMode ? '#313131' : '#f4f4f4')};`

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
