import MDEditor from "@uiw/react-md-editor";
import { PreviewWrapper } from "./MarkdownPreview.styles";
import "@uiw/react-md-editor/markdown-editor.css";
import "@uiw/react-markdown-preview/markdown.css";

function MarkdownPreview({ value, isDark }) {
  return (
    <PreviewWrapper data-color-mode={isDark ? "dark" : "light"}>
      <MDEditor.Markdown source={value} />
    </PreviewWrapper>
  );
}

export default MarkdownPreview;
