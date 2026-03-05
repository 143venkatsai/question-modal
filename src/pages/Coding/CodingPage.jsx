import { useSelector } from "react-redux";
import MDEditor from "@uiw/react-md-editor";
import "@uiw/react-md-editor/markdown-editor.css";
import "@uiw/react-markdown-preview/markdown.css";
import { codingProblemData } from "../../data/questionData";
import {
  BackLink,
  MarkdownBlock,
  Page,
  SectionTitle,
  Subtitle,
  Title,
} from "./CodingPage.styles";

function CodingPage() {
  const themeName = useSelector((state) => state.theme.name);
  const isDark = themeName === "DARK";

  return (
    <Page>
      <Title>{codingProblemData.title}</Title>
      <Subtitle>{`Difficulty: ${codingProblemData.difficulty}`}</Subtitle>
      <BackLink to="/">Back to home</BackLink>
      <MarkdownBlock>
        <div data-color-mode={isDark ? "dark" : "light"}>
          <MDEditor.Markdown source={codingProblemData.description} />
        </div>
      </MarkdownBlock>
      <SectionTitle>Input Rules</SectionTitle>
      <MarkdownBlock>
        <div data-color-mode={isDark ? "dark" : "light"}>
          <MDEditor.Markdown source={codingProblemData.inputRules} />
        </div>
      </MarkdownBlock>
    </Page>
  );
}

export default CodingPage;
