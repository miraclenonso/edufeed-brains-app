import supabase from '../../supabase/supabase';

// 🔁 Step 1: Generate a shuffled array of numbers from 1 to max using Fisher-Yates
const getRandomUniqueNumbers = (count, max) => {
  const numbers = Array.from({ length: max }, (_, i) => i); // [0, 1, ..., max - 1]

  for (let i = numbers.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
  }

  return numbers.slice(0, count);
};

// ✅ Main function to fetch random questions for a specific topic and count
const fetchDrillQuestions = async ({ subject, tableName, topic, limit }) => {
  try {
    // 🔍 Step 1: Fetch all question IDs for the specified topic
    const { data: topicData, error: topicError } = await supabase
      .from(tableName)
      .select('id')
      .eq('topic', topic);

    if (topicError || !topicData?.length) {
      console.error(`❌ Could not get questions for topic "${topic}" in ${subject}:`, topicError?.message);
      return null;
    }

    const allIds = topicData.map(q => q.id);

    // 🎲 Step 2: Shuffle and pick random IDs
    const randomIndexes = getRandomUniqueNumbers(limit, allIds.length);
    const selectedIds = randomIndexes.map(index => allIds[index]);

    // 📥 Step 3: Fetch questions by selected IDs
    const { data, error } = await supabase
      .from(tableName)
      .select('*')
      .in('id', selectedIds);

    if (error) {
      console.error(`❌ Supabase error fetching ${subject}:`, error.message);
      return null;
    }

    console.log(`✅ Fetched ${data.length} questions for ${subject} (Topic: ${topic})`);
    return data;
  } catch (err) {
    console.error(`❌ Unexpected error fetching ${subject}:`, err.message);
    return null;
  }
};

export default fetchDrillQuestions;
