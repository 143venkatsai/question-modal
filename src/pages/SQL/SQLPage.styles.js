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

export const MarkdownBlock = styled.div`
  .wmde-markdown {
    background: ${({ theme }) => theme.body.primary.base};
    color: ${({ theme }) => theme.text.primary};
    font-family: "Work Sans", sans-serif;
  }

  .wmde-markdown h1,
  .wmde-markdown h2,
  .wmde-markdown h3,
  .wmde-markdown h4,
  .wmde-markdown h5,
  .wmde-markdown h6,
  .wmde-markdown p,
  .wmde-markdown li,
  .wmde-markdown strong {
    color: ${({ theme }) => theme.text.primary};
  }

  .wmde-markdown pre,
  .wmde-markdown code {
    background: ${({ theme }) => theme.body.secondary.base};
    color: ${({ theme }) => theme.text.primary};
  }

  .wmde-markdown pre {
    border: 1px solid ${({ theme }) => theme.border.primary};
    border-radius: 12px;
    padding: 0.9rem;
  }
`;

export const TableWrap = styled.div`
  overflow-x: auto;
`;

export const SqlTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  min-width: 420px;
  border: 1px solid ${({ theme }) => theme.border.primary};

  th,
  td {
    border: 1px solid ${({ theme }) => theme.border.primary};
    text-align: left;
    padding: 0.65rem 0.75rem;
    color: ${({ theme }) => theme.text.primary};
  }

  th {
    background: ${({ theme }) => theme.body.secondary.base};
  }
`;
