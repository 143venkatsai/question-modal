import { Card, CardBody, CardTitle } from "./ContentSection.styles";

function ContentSection({ title, children }) {
  return (
    <Card>
      {title ? <CardTitle>{title}</CardTitle> : null}
      <CardBody>{children}</CardBody>
    </Card>
  );
}

export default ContentSection;
