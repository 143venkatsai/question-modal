import styled from "styled-components";

export const PreviewWrapper = styled.div`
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
