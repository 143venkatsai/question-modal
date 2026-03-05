import styled from "styled-components";

export const NavContainer = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
`;

export const NavItem = styled.div`
  a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 92px;
    padding: 0.65rem 1rem;
    border-radius: 999px;
    border: 1px solid ${({ theme }) => theme.border.primary};
    color: ${({ theme }) => theme.text.primary};
    background: ${({ theme }) => theme.body.secondary.base};
    text-decoration: none;
    font-weight: 600;
    transition: all 0.2s ease;
  }

  a:hover {
    border-color: ${({ theme }) => theme.primary.base};
  }

  a.active {
    border-color: ${({ theme }) => theme.primary.base};
    background: ${({ theme }) => theme.primary.base};
    color: #fff;
  }
`;
