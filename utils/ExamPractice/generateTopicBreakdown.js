const generateTopicBreakdown = (questionsList, selectedOptions, selectedSubjects) => { 
  const topicMap = {};

  questionsList.forEach((question, index) => {
    let topic = question.topic?.trim() || 'Unknown Topic';

    // 🔁 Group "Chapter 1", "Chapter 2", etc. as "Reading Text"
    if (/^chapter\s*\d+/i.test(topic)) {
      topic = 'Reading Text';
    }

    const correctOption = question.correct_option?.toLowerCase();
    const selected = selectedOptions[index]?.toLowerCase();

    if (!topicMap[topic]) {
      topicMap[topic] = {
        total: 0,
        correct: 0,
      };
    }

    topicMap[topic].total += 1;
    if (selected === correctOption) {
      topicMap[topic].correct += 1;
    }
  });

  // Convert object to array
  return Object.entries(topicMap).map(([topic, { total, correct }]) => ({
    topic,
    total,
    correct,
    percentage: Math.round((correct / total) * 100),
  }));
};

export default generateTopicBreakdown;
