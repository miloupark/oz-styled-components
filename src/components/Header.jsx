import styled from "styled-components";
import { flexBetween, flexCenter, txtBase } from "../styles/mixins";

export default function Header() {
  return (
    <HeaderContainer>
      <h2>OZ코딩스쿨</h2>
      <Menu>
        <MenuItem>로그인</MenuItem>
        <MenuItem>회원가입</MenuItem>
        <MenuItem>내클래스</MenuItem>
      </Menu>
    </HeaderContainer>
  );
}

const HeaderContainer = styled.header`
  ${flexBetween};
  flex-direction: row;
  padding: 20px 20px;
  color: ${({ theme }) => theme.colors.white};
  background: ${({ theme }) => theme.colors.black};
`;

const Menu = styled.ul`
  ${flexCenter};
  gap: 20px;
`;

const MenuItem = styled.li`
  ${txtBase}
  cursor: pointer;
  &:hover {
    color: ${({ theme }) => theme.colors.yellow};
  }
`;
