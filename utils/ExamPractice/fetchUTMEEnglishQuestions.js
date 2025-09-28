import supabase from '../../supabase/supabase';

// 🔁 Fisher-Yates shuffle
const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

// 🔍 Generic fetcher with optional filters
const fetchAndShuffleData = async (table, filters = {}, count) => {
  try {
    let query = supabase.from(table).select('*');

    Object.entries(filters).forEach(([key, value]) => {
      query = query.eq(key, value);
    });

    const { data, error } = await query;

    if (error) {
      console.error(`❌ Error fetching from ${table}:`, error.message);
      return null;
    }

    if (!data || data.length === 0) {
      console.warn(`⚠️ No data found in ${table} with filters:`, filters);
      return null;
    }

    return shuffleArray(data).slice(0, count);
  } catch (error) {
    console.error(`❌ Unexpected error in fetchAndShuffleData:`, error);
    return null;
  }
};

const fetchRandomByTopic = async (topic, count) => {
  console.log(`🔍 Fetching ${count} questions by topic: ${topic}`);
  return await fetchAndShuffleData('utme_english_language_questions', { topic }, count);
};

const fetchRandomBySection = async (section, count) => {
  console.log(`🔍 Fetching ${count} questions by section: ${section}`);
  return await fetchAndShuffleData('utme_english_language_questions', { section }, count);
};

const fetchRandomReadingText = async (count) => {
  console.log(`📖 Fetching ${count} reading text questions...`);
  const questions = await fetchAndShuffleData('utme_reading_text_questions', {}, count);

  if (!questions) return [];

  return questions.map((q) => ({
    ...q,
    section: 'SECTION A',
    group_id: 'reading_text',
    sub_topic: '',
    passage: '',
  }));
};

// 📚 Fetch comprehension group (keep order_number intact)
const fetchRandomComprehensionGroup = async () => {
  console.log(`📚 Fetching comprehension group...`);

  try {
    const { data: all, error } = await supabase
      .from('utme_english_language_questions')
      .select('group_id, topic')
      .eq('topic', 'Comprehension Passage')
      .filter('group_id', 'not.is', null)
      .filter('group_id', 'neq', '');

    if (error) {
      console.error(`❌ Error fetching group IDs:`, error.message);
      return null;
    }

    const groupIds = [...new Set(all.map((item) => item.group_id))];

    if (groupIds.length === 0) {
      console.warn(`⚠️ No valid comprehension group IDs found`);
      return null;
    }

    const randomGroup = groupIds[Math.floor(Math.random() * groupIds.length)];
    console.log(`🎯 Selected comprehension group: ${randomGroup}`);

    const { data: questions, error: fetchError } = await supabase
      .from('utme_english_language_questions')
      .select('*')
      .eq('group_id', randomGroup)
      .order('order_number', { ascending: true }); // ✅ Keep order intact

    if (fetchError) {
      console.error(`❌ Error fetching questions for group '${randomGroup}':`, fetchError.message);
      return null;
    }

    if (!questions || questions.length === 0) {
      console.warn(`⚠️ No questions found for group '${randomGroup}'`);
      return null;
    }

    console.log(`✅ Fetched ${questions.length} comprehension questions`);
    return questions.slice(0, 5); // no shuffle, use order_number
  } catch (err) {
    console.error('❌ Exception in fetchRandomComprehensionGroup:', err.message);
    return null;
  }
};

// 📚 Fetch cloze group (keep order_number intact)
const fetchRandomClozeGroup = async () => {
  console.log(`📚 Fetching cloze group...`);

  try {
    const { data: all, error } = await supabase
      .from('utme_english_language_questions')
      .select('group_id, topic')
      .eq('topic', 'Cloze Passage')
      .filter('group_id', 'not.is', null)
      .filter('group_id', 'neq', '');

    if (error) {
      console.error(`❌ Error fetching Cloze group IDs:`, error.message);
      return null;
    }

    const groupIds = [...new Set(all.map((item) => item.group_id))];
    if (groupIds.length === 0) {
      console.warn(`⚠️ No valid Cloze group IDs found`);
      return null;
    }

    const randomGroup = groupIds[Math.floor(Math.random() * groupIds.length)];
    console.log(`🎯 Selected Cloze group: ${randomGroup}`);

    const { data: questions, error: fetchError } = await supabase
      .from('utme_english_language_questions')
      .select('*')
      .eq('group_id', randomGroup)
      .order('order_number', { ascending: true }); // ✅ Keep order intact

    if (fetchError) {
      console.error(`❌ Error fetching Cloze questions:`, fetchError.message);
      return null;
    }

    if (!questions || questions.length === 0) {
      console.warn(`⚠️ No Cloze questions found for group '${randomGroup}'`);
      return null;
    }

    console.log(`✅ Fetched ${questions.length} Cloze questions`);
    return questions.slice(0, 5); // no shuffle, use order_number
  } catch (err) {
    console.error('❌ Exception in fetchRandomClozeGroup:', err.message);
    return null;
  }
};

// 🚀 Main generator
const fetchUTMEEnglishQuestions = async () => {
  console.log('🚀 Starting English quiz generation...');

  try {
    const strategies = [
      // SECTION A
      { fn: fetchRandomComprehensionGroup },     // 5
      { fn: fetchRandomClozeGroup },             // 5
      { fn: fetchRandomReadingText, args: [5] }, // 5

      // SECTION B
      { fn: fetchRandomByTopic, args: ['Sentence Interpretation', 5] },
      { fn: fetchRandomByTopic, args: ['Antonyms', 5] },
      { fn: fetchRandomByTopic, args: ['Synonyms', 5] },
      { fn: fetchRandomByTopic, args: ['Sentence completion', 15] }, // boosted

      // SECTION C
      { fn: fetchRandomBySection, args: ['SECTION C', 15] },          // boosted
    ];

    const results = [];

    for (const strategy of strategies) {
      try {
        const result = strategy.args
          ? await strategy.fn(...strategy.args)
          : await strategy.fn();
        if (result) {
          results.push(result);
        }
      } catch (err) {
        console.error(`❌ Error in ${strategy.fn.name}:`, err.message);
      }
    }

    const finalQuestions = results.flat();

    if (!finalQuestions.length) {
      console.warn('⚠️ No English questions available');
      return null;
    }

    console.log(`📦 Total English questions fetched: ${finalQuestions.length}`);
    return finalQuestions;
  } catch (err) {
    console.error('❌ Fatal error in fetchUTMEEnglishQuestions:', err.message);
    return null;
  }
};

export default fetchUTMEEnglishQuestions;
