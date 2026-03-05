import styled from "styled-components";

export const Card = styled.section`
  border: 1px solid ${({ theme }) => theme.border.primary};
  background: ${({ theme }) => theme.body.primary.base};
  border-radius: 14px;
  padding: 1rem;
  box-shadow: 0 8px 24px ${({ theme }) => theme.shadow.opacity_05};
  margin-bottom: 1rem;

  @media (min-width: 768px) {
    padding: 1.25rem;
  }
`;

export const CardTitle = styled.h2`
  margin: 0 0 0.75rem;
  font-size: clamp(1.05rem, 1.8vw, 1.4rem);
  color: ${({ theme }) => theme.text.primary};
`;

export const CardBody = styled.div`
  color: ${({ theme }) => theme.text.primary};
  line-height: 1.6;
`;
