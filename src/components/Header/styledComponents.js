import styled from 'styled-components'

export const NavContainer = styled.nav`
  background-color:${props => (props.isDarkMode ? '#212121' : '#f9f9f9')} ;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-left: 100px;
  padding-right: 100px;
  height: 70px;`

export const HeaderLogo = styled.img`
height: 40px;
width: 200px;`

export const HeaderListContainer = styled.ul`
  list-style-type: none;
  margin: 0%;
  padding: 0%;
  display: flex;
  justify-content: space-around;
  align-items: center;
  width: 30%;
  `

export const ToggleThemeButton = styled.button`
  height: 40px;
  background-color: transparent;
  cursor: pointer;
  outline: none;
  border: none;`

export const LogoutButton = styled.button`
  cursor: pointer;
  border: solid 1px ${props => (props.isDarkMode ? '#ffffff' : '#3b82f6')};
  outline: none;
  height: 40px;
  width: 90px;
  font-family: Roboto;
  font-size: 18px;
  color: ${props => (props.isDarkMode ? '#ffffff' : '#3b82f6')};
  background-color: transparent;
  border-radius: 3px;`

export const CancelButton = styled.button`
  cursor: pointer;
  border: solid 1px ${props => (props.isDarkMode ? '#94a3b8' : '#909090')};
  outline: none;
  height: 40px;
  width: 90px;
  font-family: Roboto;
  font-size: 18px;
  color: ${props => (props.isDarkMode ? '#cbd5e1' : '#616e7c')};
  background-color: transparent;
  border-radius: 2px;`

export const ConfirmButton = styled.button`
  cursor: pointer;
  border: solid 1px #3b82f6;
  outline: none;
  height: 40px;
  width: 90px;
  font-family: Roboto;
  font-size: 18px;
  color: #ffffff;
  background-color: #3b82f6;
  border-radius: 2px;`

export const ProfileLogo = styled.img`
  height: 40px;`

export const PopUpContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding-left: 50px;
  padding-right: 50px;
  padding-top: 20px;
  padding-bottom: 20px;
  margin: 0%;
  border-radius: 10px;
  background-color: ${props => (props.isDarkMode ? '#212121' : '#f4f4f4')};`

export const PopupWarning = styled.p`
font-family: "Roboto";
font-size: 18px;
margin-bottom: 40px;
color: ${props => (props.isDarkMode ? '#ffffff' : '#0f0f0f')}`

export const ButtonContainer = styled.div`
  display: flex;
  justify-content: space-around;
  width: 100%;
  margin-bottom: 20px;`
