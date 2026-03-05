import { useSelector } from "react-redux";
import MDEditor from "@uiw/react-md-editor";
import "@uiw/react-md-editor/markdown-editor.css";
import "@uiw/react-markdown-preview/markdown.css";
import { sqlProblemData } from "../../data/questionData";
import {
  BackLink,
  MarkdownBlock,
  Page,
  SectionTitle,
  SqlTable,
  Subtitle,
  TableWrap,
  Title,
} from "./SQLPage.styles";

function SQLPage() {
  const themeName = useSelector((state) => state.theme.name);
  const isDark = themeName === "DARK";

  return (
    <Page>
      <Title>{sqlProblemData.title}</Title>
      <Subtitle>{`Difficulty: ${sqlProblemData.difficulty}`}</Subtitle>
      <BackLink to="/">Back to home</BackLink>
      <MarkdownBlock>
        <div data-color-mode={isDark ? "dark" : "light"}>
          <MDEditor.Markdown source={sqlProblemData.description} />
        </div>
      </MarkdownBlock>
      <SectionTitle>Table</SectionTitle>
      <TableWrap>
        <SqlTable>
          <thead>
            <tr>
              {sqlProblemData.tableColumns.map((column) => (
                <th key={column}>{column}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sqlProblemData.tableRows.map((row, rowIndex) => (
              <tr key={`row-${rowIndex}`}>
                {row.map((cell, cellIndex) => (
                  <td key={`cell-${rowIndex}-${cellIndex}`}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </SqlTable>
      </TableWrap>
      <SectionTitle>Input Rules</SectionTitle>
      <MarkdownBlock>
        <div data-color-mode={isDark ? "dark" : "light"}>
          <MDEditor.Markdown source={sqlProblemData.inputRules} />
        </div>
      </MarkdownBlock>
    </Page>
  );
}

export default SQLPage;
