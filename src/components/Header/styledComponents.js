import styled from 'styled-components'

export const NavContainer = styled.nav`
  background-color: ${props => (props.isDarkMode ? '#212121' : '#f9f9f9')};
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  height: 70px;

  @media screen and (min-width: 768px) {
    padding: 0 50px;
  }
`

export const MobileHeaderContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;

  @media screen and (min-width: 768px) {
    display: none;
  }
`

export const DesktopHeaderContainer = styled.div`
  display: none;

  @media screen and (min-width: 768px) {
    display: block;
  }
`

export const HamburgerMenuButton = styled.button`
  background-color: transparent;
  border: none;
  cursor: pointer;
  outline: none;
  padding: 5px;
`

export const LogoutIconButton = styled.button`
  background-color: transparent;
  border: none;
  cursor: pointer;
  outline: none;
  padding: 5px;
`

export const MobileMenuPopup = styled.div`
  background-color: ${props => (props.isDarkMode ? '#212121' : '#ffffff')};
  width: 100vw;
  height: 100vh;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
`

export const MobileMenuHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid
    ${props => (props.isDarkMode ? '#383838' : '#e2e8f0')};
`

export const CloseButton = styled.button`
  background-color: transparent;
  border: none;
  cursor: pointer;
  outline: none;
  padding: 5px;
`

export const MobileNavList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  padding-top: 20px;
`

export const MobileNavItem = styled.li`
  margin: 0;
  padding: 0;
`

export const MobileNavLink = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 15px 20px;
  color: ${props => {
    if (props.isActive) {
      return '#ff0000'
    }
    return props.isDarkMode ? '#cccccc' : '#606060'
  }};
  background-color: ${props => {
    if (props.isActive) {
      return props.isDarkMode ? '#383838' : '#f1f5f9'
    }
    return 'transparent'
  }};
  font-family: 'Roboto';
  font-size: 16px;
  font-weight: ${props => (props.isActive ? '600' : 'normal')};
  cursor: pointer;

  &:hover {
    background-color: ${props => (props.isDarkMode ? '#383838' : '#f1f5f9')};
  }
`

export const HeaderLogo = styled.img`
  height: 30px;
  width: 120px;

  @media screen and (min-width: 768px) {
    height: 40px;
    width: 200px;
  }
`

export const HeaderListContainer = styled.ul`
  list-style-type: none;
  margin: 0;
  padding: 0;
  display: flex;
  justify-content: space-around;
  align-items: center;
  width: 200px;
`

export const ToggleThemeButton = styled.button`
  height: 40px;
  background-color: transparent;
  cursor: pointer;
  outline: none;
  border: none;
`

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
  border-radius: 3px;
`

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
  border-radius: 2px;
`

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
  border-radius: 2px;
`

export const ProfileLogo = styled.img`
  height: 40px;
`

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
  background-color: ${props => (props.isDarkMode ? '#212121' : '#f4f4f4')};
`

export const PopupWarning = styled.p`
  font-family: 'Roboto';
  font-size: 18px;
  margin-bottom: 40px;
  color: ${props => (props.isDarkMode ? '#ffffff' : '#0f0f0f')};
`

export const ButtonContainer = styled.div`
  display: flex;
  justify-content: space-around;
  width: 100%;
  margin-bottom: 20px;
`
