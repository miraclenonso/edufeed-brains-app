import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Pressable,
  FlatList,
  Image,
  ToastAndroid,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
  Extrapolate,
  withSpring,
} from 'react-native-reanimated';
import Fonts from '../../../../themes/font';
import Tts from 'react-native-tts';
import ShimmerLoading from './ShimmerLoading';
import FlashCardMathView from '../../../../MathViewComponents/FlashCardMathView';
import supabase from '../../../../supabase/supabase';
import NetInfo from '@react-native-community/netinfo';

const { width, height } = Dimensions.get('window');
Tts.setDefaultLanguage('en-US');
Tts.setDefaultRate(0.4);

const isLatex = (str) => {
  if (typeof str !== 'string') return false;

  // Require at least one known LaTeX command or math environment
  const latexPatterns = [
    /\\frac/,         // \frac
    /\\sqrt/,         // \sqrt
    /\\begin\{.*?\}/, // \begin{...}
    /\\end\{.*?\}/,   // \end{...}
    /\\[a-zA-Z]+/,    // any \command
    /\$.*?\$/,        // $...$
    /\\\(|\\\)/,      // \( or \)
    /\\\[|\\\]/       // \[ or \]
  ];

  return latexPatterns.some((pattern) => pattern.test(str));
};

const Counter = ({ currentIndex, total }) => (
  <View style={styles.counterContainer}>
    <Text style={styles.counterText}>
      <Text style={styles.currentNumber}>{currentIndex}</Text>
      <Text style={styles.totalText}> / {total}</Text>
    </Text>
  </View>
);

const Card = ({ question, answer, isActive, explanation, reshuffleKey }) => {
  const rotation = useSharedValue(0);
  const scale = useSharedValue(isActive ? 1 : 0.9);
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    scale.value = withSpring(isActive ? 1 : 0.9, {
      damping: 10,
      stiffness: 100,
    });
  }, [isActive]);

  const flipCard = () => {
    const willBeFlipped = rotation.value === 0;
    setIsFlipped(willBeFlipped);
    rotation.value = withTiming(willBeFlipped ? 180 : 0, { duration: 500 });
  };

  //FOR TEXT TO SPEECH

  const stripLatex = (text) => {
    return text
      // 1) \text{...} → plain text
      .replace(/\\text\{([^}]*)\}/g, '$1')
  
      // 2) Fractions: \frac{a}{b} → a divided by b
      .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '$1 divided by $2')
  
      // 3) Superscripts with degrees: 90^{\circ} or 90^{\degree} → 90 degrees
      .replace(/\^\{\\(circ|degree)\}/g, ' degrees.')
  
      // 4) Superscripts with numeric/letter: x^2 → x to the power of 2
      .replace(/\^(\d+|[a-zA-Z])/g, ' to the power of $1')
  
      // 5) Subscripts: x_1 → x sub 1
      .replace(/_([a-zA-Z0-9]+)/g, ' sub $1')

      // 5b) Add inverse trig functions
      .replace(/\\arcsin/g, ' arc sine')
      .replace(/\\arccos/g, ' arc cosine')
      .replace(/\\arctan/g, ' arc tangent')
      .replace(/\\arccot/g, ' arc cotangent')
  
      // 6) Greek letters (lowercase + some uppercase)
      .replace(/\\alpha/g, ' alpha')
      .replace(/\\beta/g, ' beta')
      .replace(/\\gamma/g, ' gamma')
      .replace(/\\delta/g, ' delta')
      .replace(/\\epsilon/g, ' epsilon')
      .replace(/\\zeta/g, ' zeta')
      .replace(/\\eta/g, ' eta')
      .replace(/\\theta/g, ' theta')
      .replace(/\\iota/g, ' iota')
      .replace(/\\kappa/g, ' kappa')
      .replace(/\\lambda/g, ' lambda')
      .replace(/\\mu/g, ' mu')
      .replace(/\\nu/g, ' nu')
      .replace(/\\xi/g, ' xi')
      .replace(/\\omicron/g, ' omicron')
      .replace(/\\pi/g, ' pi')
      .replace(/\\rho/g, ' rho')
      .replace(/\\sigma/g, ' sigma')
      .replace(/\\tau/g, ' tau')
      .replace(/\\upsilon/g, ' upsilon')
      .replace(/\\phi/g, ' phi')
      .replace(/\\chi/g, ' chi')
      .replace(/\\psi/g, ' psi')
      .replace(/\\omega/g, ' omega')
      .replace(/\\Gamma/g, ' capital gamma')
      .replace(/\\Delta/g, ' capital delta')
      .replace(/\\Theta/g, ' capital theta')
      .replace(/\\Lambda/g, ' capital lambda')
      .replace(/\\Xi/g, ' capital xi')
      .replace(/\\Pi/g, ' capital pi')
      .replace(/\\Sigma/g, ' capital sigma')
      .replace(/\\Upsilon/g, ' capital upsilon')
      .replace(/\\Phi/g, ' capital phi')
      .replace(/\\Psi/g, ' capital psi')
      .replace(/\\Omega/g, ' capital omega')
  
      // 7) Math functions
      .replace(/\\sin/g, ' sine')
      .replace(/\\cos/g, ' cosine')
      .replace(/\\tan/g, ' tangent')
      .replace(/\\cot/g, ' cotangent')
      .replace(/\\sec/g, ' secant')
      .replace(/\\csc/g, ' cosecant')
      .replace(/\\log/g, ' log')
      .replace(/\\ln/g, ' natural log')
      .replace(/\\exp/g, ' exponential')
  
      // 8) Arithmetic & comparison symbols
      .replace(/\\times/g, ' times')
      .replace(/\\cdot/g, ' times')
      .replace(/\\div/g, ' divided by')
      .replace(/\\pm/g, ' plus or minus')
      .replace(/\\mp/g, ' minus or plus')
      .replace(/\\geq/g, ' greater than or equal to')
      .replace(/\\leq/g, ' less than or equal to')
      .replace(/\\neq/g, ' not equal to')
      .replace(/\\approx/g, ' approximately')
      .replace(/\\equiv/g, ' equivalent to')
  
      // 9) Arrows
      .replace(/\\rightarrow/g, ' goes to')
      .replace(/\\leftarrow/g, ' goes from')
      .replace(/\\xrightarrow\{([^}]*)\}/g, ' goes to with $1')
      .replace(/\\xleftarrow\{([^}]*)\}/g, ' goes from with $1')
  
      // 10) Other symbols
      .replace(/\\infty/g, ' infinity')
      .replace(/\\partial/g, ' partial')
      .replace(/\\nabla/g, ' del')
      .replace(/\\degree/g, ' degrees')
      .replace(/\\angle/g, ' angle')
      .replace(/\\sum/g, ' sum')
      .replace(/\\prod/g, ' product')
      .replace(/\\int/g, ' integral')
      .replace(/\\lim/g, ' limit')
      .replace(/\\sqrt/g, ' square root')
      .replace(/\\prime/g, ' prime')
      .replace(/\\ldots/g, ' dot dot dot')
      .replace(/\\dots/g, ' dot dot dot')
      .replace(/\\therefore/g, ' therefore')
      .replace(/°/g, ' degrees.')
      .replace(/\\because/g, ' because')
      .replace(/\\forall/g, ' for all')
      .replace(/\\exists/g, ' there exists')
      .replace(/\\rightarrowtail/g, ' maps to')
      .replace(/\\mapsto/g, ' maps to')
  
      // 11) Remove remaining LaTeX commands
      .replace(/\\[a-zA-Z]+/g, '')
  
      // 12) Remove stray braces, dollar signs, and backticks
      .replace(/[{}$`]/g, '')
  
      // 13) Collapse extra spaces
      .replace(/\s+/g, ' ')
      .trim()

      // 14) Explicitly handle brackets for clear TTS reading
      .replace(/\\left\[/g, ' open bracket ')
      .replace(/\\right\]/g, ' close bracket ')
      .replace(/\\left\{/g, ' open brace ')
      .replace(/\\right\}/g, ' close brace ')
      .replace(/\[/g, ' open bracket ')
      .replace(/\]/g, ' close bracket ')
      .replace(/\{/g, ' open brace ')
      .replace(/\}/g, ' close brace ');
  };

  const speakText = () => {
    Tts.stop();
    if (isFlipped) {
      let textToSpeak = stripLatex(answer);
      if (explanation) {
        textToSpeak += `. Explanation: ${stripLatex(explanation)}`;
      }
      Tts.speak(textToSpeak);
    } else {
      Tts.speak(stripLatex(question));
    }
  };
  
  const handleSpeakerPress = (e) => {
    e.stopPropagation();
    speakText();
  };

  const frontStyle = useAnimatedStyle(() => {
    const opacity = interpolate(rotation.value, [0, 90], [1, 0], Extrapolate.CLAMP);
    return {
      opacity,
      transform: [{ perspective: 1000 }, { rotateY: `${rotation.value}deg` }, { scale: scale.value }],
    };
  });

  const backStyle = useAnimatedStyle(() => {
    const opacity = interpolate(rotation.value, [90, 180], [0, 1], Extrapolate.CLAMP);
    return {
      opacity,
      transform: [{ perspective: 1000 }, { rotateY: `${rotation.value - 180}deg` }, { scale: scale.value }],
    };
  });

  const containerStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <View>
      <Animated.View style={[styles.cardContainer, containerStyle]}>
        <Pressable onPress={flipCard} style={styles.cardPressable}>
          <View style={styles.card}>
            <Animated.View style={[styles.face, frontStyle]}>
            {
              isLatex(question) ? (
                <FlashCardMathView key={`question-${reshuffleKey}`} latex={question} />
              ) : (
                <Text style={styles.text}>{question}</Text>
              )
            }
              <View style={styles.tapHintContainer}>
                <Text style={styles.tapHintText}>Tap to reveal answer</Text>
              </View>
            </Animated.View>
            <Animated.View style={[styles.back, backStyle]}>
            {
              isLatex(answer) ? (
                <FlashCardMathView  key={`answer-${reshuffleKey}`} latex={answer} />
                ) : (
                  <>
                  <Text style={styles.text}>{answer}</Text>
                  {explanation && (
                    <Text style={styles.explanationText}>Explanation: {explanation}</Text>
                  )}
                  </>
                )
            }
              <View style={styles.tapHintContainer}>
                <Text style={styles.tapHintText}>Tap to see question</Text>
              </View>
            </Animated.View>
          </View>
        </Pressable>
        <View style={styles.speakerButtonContainerFront}>
          <Pressable onPress={handleSpeakerPress} style={styles.speakerButton}>
            <Image source={require('../../../../assets/images/OtherIcons/speech-icon.png')} style={styles.speakerIcon} />
          </Pressable>
        </View>
        <View style={styles.speakerButtonContainerBack}>
          <Pressable onPress={handleSpeakerPress} style={styles.speakerButton}>
            <Image source={require('../../../../assets/images/OtherIcons/speech-icon.png')} style={styles.speakerIcon} />
          </Pressable>
        </View>
      </Animated.View>
    </View>
  );
};

const FlashCardList = ({ tableName, topic, questionCount }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [flashcards, setFlashcards] = useState([]);
  const [error, setError] = useState(null);
  const [isConnected, setIsConnected] = useState(true);
  const [reshuffleKey, setReshuffleKey] = useState(0);

  const flatListRef = useRef(null);

  const fetchFlashcards = useCallback(async () => {
    try {
      setIsLoading(true);
      setActiveIndex(0);
      setError(null);

      const net = await NetInfo.fetch();
      if (!net.isConnected) {
        setIsConnected(false);
        setIsLoading(false);
        return;
      } else {
        setIsConnected(true);
      }

      let query = supabase
        .from(tableName)
        .select('question, answer, topic, type, explanation')
        .order('created_at', { ascending: false });

      if (topic && topic !== 'All') {
        query = query.eq('topic', topic);
      }

      const { data, error: supabaseError } = await query;
      if (supabaseError) throw supabaseError;

      const shuffled = [...data].sort(() => 0.5 - Math.random());
      const selectedQuestions = shuffled.slice(0, questionCount);

      setFlashcards(selectedQuestions.map((item, index) => ({
        id: index.toString(),
        q: item.question,
        a: item.answer,
        e: item.explanation,
      })));

      setIsLoading(false);
      setTimeout(()=> ToastAndroid.show("Swipe left or right to move between cards.", ToastAndroid.SHORT), 1200);
    } catch (err) {
      console.error('Error fetching flashcards:', err);
      setError(err.message);
      setIsLoading(false);
    }
  }, [tableName, topic, questionCount]);

  useEffect(() => {
    fetchFlashcards();
  }, [fetchFlashcards]);

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setActiveIndex(viewableItems[0].index);
    }
  }).current;

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 50,
  }).current;

  const handleRetry = () => fetchFlashcards();

  const reshuffleFlashcards = () => {
    setIsLoading(true);
    setTimeout(() => reshuffle(), 200);
    setTimeout(() => {
      setIsLoading(false);
      ToastAndroid.show('Cards reshuffled!', ToastAndroid.SHORT);
    }, 500);
  }

  const reshuffle = () => {
    
    const shuffled = [...flashcards].sort(() => 0.5 - Math.random());

    setFlashcards(
      shuffled.map((item, index) => ({ ...item, id: index.toString() }))
    );

    setReshuffleKey((prev) => prev + 1);
  
    setActiveIndex(0);
    flatListRef.current?.scrollToIndex({ 
      index: 0,
      animated: false,
    });
  };

  global.reshuffleCards = reshuffleFlashcards;

  const reloadFlashcards = () => {
    fetchFlashcards();
  };

  global.reloadCards = reloadFlashcards;

  if (!isConnected) {
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.errorText}>No internet connection</Text>
        <Pressable onPress={handleRetry} style={styles.retryButton}>
          <Text style={styles.retryButtonText}>Retry</Text>
        </Pressable>
      </View>
    );
  }

  if (isLoading) return <ShimmerLoading />;

  if (error) {
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.errorText}>Error loading flashcards: {error}</Text>
        <Pressable onPress={handleRetry} style={styles.retryButton}>
          <Text style={styles.retryButtonText}>Retry</Text>
        </Pressable>
      </View>
    );
  }

  if (flashcards.length === 0) {
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.errorText}>No flashcards found for the selected criteria</Text>
        <Pressable onPress={handleRetry} style={styles.retryButton}>
          <Text style={styles.retryButtonText}>Retry</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Counter currentIndex={activeIndex + 1} total={flashcards.length} />
      <FlatList
        ref={flatListRef}
        data={flashcards}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <Card
            key={`${item.id}-${reshuffleKey}`}
            question={item.q}
            answer={item.a}
            explanation={item.e}
            isActive={index === activeIndex}
            onLatexLoad={() => setLatexLoaded(prev => prev + 1)}
          />
        )}        
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        contentContainerStyle={styles.listContainer}
        snapToAlignment="center"
        decelerationRate="fast"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
  },
  cardContainer: {
    width: width * 0.85,
    height: height * 0.65,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  cardPressable: {
    width: '100%',
    height: '100%',
  },
  card: {
    width: '100%',
    height: '100%',
    borderRadius: 24,
    position: 'relative',
    backgroundColor: 'transparent',
  },
  face: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: '#68BC98',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    backfaceVisibility: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
  },
  back: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: '#FDA863',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    backfaceVisibility: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
  },
  text: {
    fontSize: 22,
    color: '#fff',
    paddingHorizontal: 24,
    textAlign: 'center',
    fontFamily: Fonts.flashcards,
  },
  explanationText: {
    fontSize: 16,
    color: '#fff',
    paddingHorizontal: 24,
    paddingTop: 15,
    textAlign: 'center',
    fontFamily: Fonts.italic,
  },
  tapHintContainer: {
    position: 'absolute',
    bottom: 20,
    backgroundColor: 'rgba(0,0,0,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  tapHintText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    fontFamily: Fonts.primary,
  },
  counterContainer: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: 'rgba(104, 188, 152, 0.2)',
    borderRadius: 20,
    marginTop: 30,
  },
  counterText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#555',
    fontFamily: Fonts.primary,
  },
  currentNumber: {
    color: '#68BC98',
    fontSize: 22,
    fontWeight: 'bold',
  },
  totalText: {
    color: '#888',
  },
  speakerButtonContainerFront: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: 16,
    padding: 5,
  },
  speakerButtonContainerBack: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: 16,
    padding: 5,
  },
  speakerButton: {
    padding: 5,
  },
  speakerIcon: {
    width: 15,
    height: 15,
    tintColor: 'rgba(255,255,255,0.9)',
  },
  errorText: {
    fontSize: 18,
    color: 'red',
    textAlign: 'center',
    padding: 20,
    marginBottom: 10,
  },
  retryButton: {
    backgroundColor: '#68BC98',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  retryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default FlashCardList;
