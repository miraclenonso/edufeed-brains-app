import supabase from '../../supabase/supabase';

// 🔁 Step 1: Generate a shuffled array of numbers from 1 to max using Fisher-Yates
const getRandomUniqueNumbers = (count, max) => {
  const numbers = Array.from({ length: max }, (_, i) => i + 1); // [1, 2, ..., max]

  // Fisher-Yates shuffle for stronger randomness
  for (let i = numbers.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
  }

  // Return only the first `count` unique IDs
  return numbers.slice(0, count);
};

// ✅ Main function to fetch 40 random questions with no duplicates
const fetchUTMEQuestions = async (subjectName, tableName) => {
  try {
    // 🔍 Step 2: Get the maximum ID in the table
    const { data: maxIdData, error: maxIdError } = await supabase
      .from(tableName)
      .select('id')
      .order('id', { ascending: false })
      .limit(1);

    if (maxIdError || !maxIdData?.length) {
      console.error(`❌ Could not get max ID for ${subjectName}:`, maxIdError?.message);
      return null;
    }

    const maxId = maxIdData[0].id;

    // 🎲 Step 3: Generate 40 random unique question IDs
    const randomIds = getRandomUniqueNumbers(40, maxId);

    // 📥 Step 4: Fetch questions by these IDs
    const { data, error } = await supabase
      .from(tableName)
      .select('*')
      .in('id', randomIds);

    if (error) {
      console.error(`❌ Supabase error fetching ${subjectName}:`, error.message);
      return null;
    }

    console.log(`✅ Fetched ${data.length} questions for ${subjectName}`);
    return data;
  } catch (err) {
    console.error(`❌ Unexpected error fetching ${subjectName}:`, err.message);
    return null;
  }
};

export default fetchUTMEQuestions;
