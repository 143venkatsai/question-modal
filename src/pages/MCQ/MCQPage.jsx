import { mcqData } from "../../data/questionData";
import {
  OptionsList,
  OptionItem,
  AnswerText,
  QuestionText,
  Page,
  Title,
  Subtitle,
  BackLink,
  SectionTitle,
} from "./MCQPage.styles";

function MCQPage() {
  const options = [
    mcqData.optionA,
    mcqData.optionB,
    mcqData.optionC,
    mcqData.optionD,
  ];

  return (
    <Page>
      <Title>MCQ Question</Title>
      <Subtitle>{`Level: ${mcqData.questionLevel}`}</Subtitle>
      <BackLink to="/">Back to home</BackLink>
      <SectionTitle>Question</SectionTitle>
      <QuestionText>{mcqData.question}</QuestionText>

      <SectionTitle>Options</SectionTitle>
      <OptionsList>
        {options.map((option, index) => (
          <OptionItem
            key={option}
          >{`${String.fromCharCode(65 + index)}. ${option}`}</OptionItem>
        ))}
      </OptionsList>

      <SectionTitle>Answer & Explanation</SectionTitle>
      <AnswerText>Correct Answer: {mcqData.correctAnswer}</AnswerText>
      <p>{mcqData.explanation}</p>
    </Page>
  );
}

export default MCQPage;
