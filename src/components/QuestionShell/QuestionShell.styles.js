import styled from "styled-components";

export const ShellContainer = styled.main`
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

export const ShellHeader = styled.header`
  margin-bottom: 1rem;
`;

export const ShellTitle = styled.h1`
  margin: 0;
  font-size: clamp(1.35rem, 2.3vw, 2rem);
  color: ${({ theme }) => theme.text.primary};
`;

export const MetaText = styled.p`
  margin: 0.35rem 0 0;
  color: ${({ theme }) => theme.text.secondary};
  font-size: 0.95rem;
`;

export const BodyText = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.text.primary};
  line-height: 1.6;
`;

export const SectionTitle = styled.h2`
  margin: 0.95rem 0 0.65rem;
  font-size: clamp(1.05rem, 1.7vw, 1.35rem);
  color: ${({ theme }) => theme.text.primary};
`;
