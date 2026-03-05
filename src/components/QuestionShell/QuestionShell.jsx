import {
  BodyText,
  MetaText,
  ShellContainer,
  ShellHeader,
  ShellTitle,
} from "./QuestionShell.styles";

function QuestionShell({ title, subtitle, children }) {
  return (
    <ShellContainer>
      <ShellHeader>
        <ShellTitle>{title}</ShellTitle>
        {subtitle ? <MetaText>{subtitle}</MetaText> : null}
      </ShellHeader>
      {children}
    </ShellContainer>
  );
}

export function IntroText({ children }) {
  return <BodyText>{children}</BodyText>;
}

export default QuestionShell;
