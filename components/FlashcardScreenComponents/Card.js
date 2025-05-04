import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Pressable,
  FlatList,
  Image,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
  Extrapolate,
  withSpring,
} from 'react-native-reanimated';
import Fonts from '../../themes/font';
import Tts from 'react-native-tts';
import ShimmerLoading from './ShimmerLoading';
import NetInfo from "@react-native-community/netinfo";

const { width, height } = Dimensions.get('window');

// Initialize TTS
Tts.setDefaultLanguage('en-US');

const Counter = ({ currentIndex, total }) => {
  return (
    <View style={styles.counterContainer}>
      <Text style={styles.counterText}>
        <Text style={styles.currentNumber}>{currentIndex}</Text>
        <Text style={styles.totalText}> / {total}</Text>
      </Text>
    </View>
  );
};

const Card = ({ question, answer, isActive }) => {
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
    
    if (rotation.value === 0) {
      rotation.value = withTiming(180, { duration: 500 });
    } else {
      rotation.value = withTiming(0, { duration: 500 });
    }
  };

  const speakText = () => {
    Tts.stop();
    const textToSpeak = isFlipped ? answer : question;
    Tts.speak(textToSpeak);
  };

  const handleSpeakerPress = (e) => {
    e.stopPropagation();
    speakText();
  };

  const frontStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      rotation.value,
      [0, 90],
      [1, 0],
      Extrapolate.CLAMP
    );
    return {
      opacity,
      transform: [
        { perspective: 1000 },
        { rotateY: `${rotation.value}deg` },
        { scale: scale.value },
      ],
    };
  });

  const backStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      rotation.value,
      [90, 180],
      [0, 1],
      Extrapolate.CLAMP
    );
    return {
      opacity,
      transform: [
        { perspective: 1000 },
        { rotateY: `${rotation.value - 180}deg` },
        { scale: scale.value },
      ],
    };
  });

  const containerStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  return (
    <View>
      <Animated.View style={[styles.cardContainer, containerStyle]}>
        <Pressable onPress={flipCard} style={styles.cardPressable}>
          <View style={styles.card}>
            <Animated.View style={[styles.face, frontStyle]}>
              <Text style={styles.text}>{question}</Text>
              <View style={styles.tapHintContainer}>
                <Text style={styles.tapHintText}>Tap to reveal answer</Text>
              </View>
            </Animated.View>
            <Animated.View style={[styles.back, backStyle]}>
              <Text style={styles.text}>{answer}</Text>
              <View style={styles.tapHintContainer}>
                <Text style={styles.tapHintText}>Tap to see question</Text>
              </View>
            </Animated.View>
          </View>
        </Pressable>
        <View style={styles.speakerButtonContainerFront}>
          <Pressable onPress={handleSpeakerPress} style={styles.speakerButton}>
            <Image 
              source={require('../../images/speech-icon.png')}
              style={styles.speakerIcon}
            />
          </Pressable>
        </View>
        <View style={styles.speakerButtonContainerBack}>
          <Pressable onPress={handleSpeakerPress} style={styles.speakerButton}>
            <Image 
              source={require('../../images/speech-icon.png')}
              style={styles.speakerIcon}
            />
          </Pressable>
        </View>
      </Animated.View>
    </View>
  );
};

const FlashCardList = ({ selectedSubject, selectedTopic, filterClicked, onFilterComplete }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [flashcards, setFlashcards] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isConnected, setIsConnected] = useState(true);
  const [url, setUrl] = useState(null);
  const [currentTopic, setCurrentTopic] = useState(null);
  const [run, setRun] = useState(false);
  
  const resetStates = useCallback(() => {
    setFlashcards([]);
    setError(null);
    setIsLoading(true);
    setActiveIndex(0);
  }, []);

  useEffect(() => {
    if (filterClicked) {
      console.log("MAIN ONE");
      setRun(true);
      resetStates();
      
      if (selectedSubject === 'Chemistry') {
        setUrl('https://mimimikerepo1.github.io/flashcard/chemistry.json');
        setCurrentTopic(selectedTopic);
      } else if (selectedSubject === 'Physics') {
        setUrl('https://example.com/physics-data.json');
        setCurrentTopic(selectedTopic);
      }
    } else if (selectedSubject && selectedTopic && !run) {
      console.log("IT WORKED");
      setRun(false);
      resetStates();
      
      if (selectedSubject === 'Chemistry') {
        setUrl('https://mimimikerepo1.github.io/flashcard/chemistry.json');
        setCurrentTopic(selectedTopic);
      } else if (selectedSubject === 'Physics') {
        setUrl('https://example.com/physics-data.json');
        setCurrentTopic(selectedTopic);
      }
    } else if (!selectedSubject) {
      setUrl('https://mimimikerepo1.github.io/flashcard/default.json');
      setCurrentTopic('Default');
      onFilterComplete?.();
    } 
  }, [filterClicked]);

  const fetchFlashcards = useCallback(async () => {
    if (!url || !currentTopic) {
      setTimeout(()=> setIsLoading(false) , 2000);
      onFilterComplete?.();
      return;
    }
    
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      
      const Topic = data.find(topic => topic.topic === currentTopic);

      if (Topic && Topic.questions) {
        const shuffledQuestions = [...Topic.questions].sort(() => 0.5 - Math.random());
        const uniqueQuestions = [];
        const usedIds = new Set();
        
        for (const question of shuffledQuestions) {
          if (!usedIds.has(question.id)) {
            uniqueQuestions.push({
              id: `${currentTopic}-${question.id}`,
              q: question.question,
              a: question.answer
            });
            usedIds.add(question.id);
            
            if (uniqueQuestions.length >= 10) break;
          }
        }
        
        setFlashcards(uniqueQuestions);
      } else {
        setError("No questions found for this topic");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setTimeout(()=> setIsLoading(false) , 2000);
      onFilterComplete?.();
    }
  }, [url, currentTopic, onFilterComplete]);

  useEffect(() => {
    const checkNetworkAndFetch = async () => {
      try {
        const netInfoState = await NetInfo.fetch();
        const connected = netInfoState.isConnected && netInfoState.isInternetReachable;
        setIsConnected(connected);
        
        if (!connected) {
          setError("No internet connection");
          setIsLoading(true);
          onFilterComplete?.();
          return;
        }
        
        await fetchFlashcards();
      } catch (err) {
        setError(err.message);
        setIsLoading(true);
        onFilterComplete?.();
        console.error('Network check failed:', err);
      }
    };

    if (url && currentTopic) {
      checkNetworkAndFetch();
    }
  }, [url, currentTopic, fetchFlashcards, onFilterComplete]);

  const onViewableItemsChanged = React.useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setActiveIndex(viewableItems[0].index);
    }
  }).current;

  const viewabilityConfig = React.useRef({
    itemVisiblePercentThreshold: 50,
  }).current;

  const retryFetch = useCallback(() => {
    resetStates();
    NetInfo.fetch().then(state => {
      setIsConnected(state.isConnected);
      if (state.isConnected) {
        fetchFlashcards();
      }
    });
  }, [fetchFlashcards, resetStates]);

  if (!isConnected || error) {
    return (
      <View>
        setIsLoading(true);
      </View>
    );
  }

  if (isLoading) {
    return <ShimmerLoading />;
  }

  if (flashcards.length === 0 && !isLoading) {
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.errorText}>No flashcards available</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Counter 
        currentIndex={activeIndex + 1} 
        total={flashcards.length} 
      />
      <FlatList
        data={flashcards}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <Card 
            question={item.q} 
            answer={item.a} 
            isActive={index === activeIndex}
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
    fontSize: 24,
    color: '#fff',
    padding: 24,
    textAlign: 'center',
    fontFamily: Fonts.primary,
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