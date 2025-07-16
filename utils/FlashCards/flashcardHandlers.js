import { utmeTopicsBySubject } from './flashcardDataUTME'; // or WAEC, if you're handling both

export const handleConfirmSubject = ({
  selectedSubject,
  setSubject,
  setModalVisibleSubject,
  setTopic,
  setSelectedTopic,
  topicMap = utmeTopicsBySubject
}) => {
  setSubject(selectedSubject);
  setModalVisibleSubject(false);

  const newTopics = topicMap[selectedSubject] || topicMap.default;
  const firstTopic = newTopics[0]?.id || '';
  setTopic(firstTopic);
  setSelectedTopic(firstTopic);
};

export const handleConfirmTopic = ({
  selectedTopic,
  setTopic,
  setModalVisibleTopic
}) => {
  setTopic(selectedTopic);
  setModalVisibleTopic(false);
};

export const handleConfirmQuestion = ({
  selectedQuestion,
  setQuestion,
  setModalVisibleQuestion
}) => {
  setQuestion(selectedQuestion);
  setModalVisibleQuestion(false);
};
