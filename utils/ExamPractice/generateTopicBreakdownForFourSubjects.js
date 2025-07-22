const generateTopicBreakdownForFourSubjects = (questionsList, selectedSubjects, selectedOptions) => {
  const breakdown = [];

  selectedSubjects.forEach((subject) => {
    const subjectQuestions = questionsList[subject] || [];
    const subjectSelections = selectedOptions[subject] || {};
    const topicMap = {};

    subjectQuestions.forEach((question, index) => {
      let topic = question.topic?.trim() || 'Unknown Topic';

      // Normalize chapters under a common topic
      if (/^chapter\s*\d+/i.test(topic)) {
        topic = 'Reading Text';
      }

      const correctOption = question.correct_option?.toLowerCase();
      const selected = subjectSelections[index]?.toLowerCase();

      if (!topicMap[topic]) {
        topicMap[topic] = { total: 0, correct: 0 };
      }

      topicMap[topic].total += 1;
      if (selected === correctOption) {
        topicMap[topic].correct += 1;
      }
    });

    // Build the breakdown list
    Object.entries(topicMap).forEach(([topic, { total, correct }]) => {
      breakdown.push({
        subject,
        topic,
        total,
        correct,
        percentage: Math.round((correct / total) * 100),
      });
    });
  });

  return breakdown;
};

export default generateTopicBreakdownForFourSubjects;