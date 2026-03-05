import styled from "styled-components";
import { Link } from "react-router-dom";

export const Page = styled.main`
  width: min(1100px, 100%);
  margin: 0 auto;
  padding: 1rem;

  @media (min-width: 768px) {
    padding: 1.5rem;
  }

  @media (min-width: 1024px) {
    padding: 2rem;
  }
`;

export const Title = styled.h1`
  margin: 0;
  font-size: clamp(1.35rem, 2.3vw, 2rem);
  color: ${({ theme }) => theme.text.primary};
`;

export const Subtitle = styled.p`
  margin: 0.35rem 0 0;
  color: ${({ theme }) => theme.text.secondary};
  font-size: 0.95rem;
`;

export const NavButtons = styled.div`
  margin-top: 1.2rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.7rem;
`;

export const NavButton = styled(Link)`
  text-decoration: none;
  color: #fff;
  background: ${({ theme }) => theme.primary.base};
  border-radius: 10px;
  padding: 0.6rem 0.9rem;
  font-weight: 600;
`;
