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

export const BackLink = styled(Link)`
  display: inline-flex;
  margin-top: 0.8rem;
  color: ${({ theme }) => theme.primary.base};
  text-decoration: none;
  font-weight: 600;
`;

export const SectionTitle = styled.h2`
  margin: 0.95rem 0 0.65rem;
  font-size: clamp(1.05rem, 1.7vw, 1.35rem);
  color: ${({ theme }) => theme.text.primary};
`;

export const QuestionText = styled.p`
  margin: 0;
  white-space: pre-wrap;
  color: ${({ theme }) => theme.text.primary};
`;

export const OptionsList = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 0.65rem;
`;

export const OptionItem = styled.li`
  border: 1px solid ${({ theme }) => theme.option.default.border};
  background: ${({ theme }) => theme.body.secondary.base};
  color: ${({ theme }) => theme.text.primary};
  border-radius: 10px;
  padding: 0.75rem;
`;

export const AnswerText = styled.p`
  margin: 0 0 0.35rem;
  font-weight: 700;
  color: ${({ theme }) => theme.text.primary};
`;
