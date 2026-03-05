import {
  NavButton,
  NavButtons,
  Page,
  Subtitle,
  Title,
} from "./HomePage.styles";

function HomePage() {
  return (
    <Page>
      <Title>Question Workspace</Title>
      <Subtitle>Select a question type</Subtitle>
      <NavButtons>
        <NavButton to="/mcq">MCQ</NavButton>
        <NavButton to="/coding">Coding</NavButton>
        <NavButton to="/sql">SQL</NavButton>
      </NavButtons>
    </Page>
  );
}

export default HomePage;
