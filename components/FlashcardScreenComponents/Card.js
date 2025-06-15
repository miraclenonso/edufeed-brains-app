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

const FlashCardList = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  
  // Hardcoded flashcards data
  const flashcards = [
    { id: '1', q: 'What is the capital of France?', a: 'Paris' },
    { id: '2', q: 'What is 2 + 2?', a: '4' },
    { id: '3', q: 'What is the largest planet in our solar system?', a: 'Jupiter' },
    { id: '4', q: 'Who painted the Mona Lisa?', a: 'Leonardo da Vinci' },
    { id: '5', q: 'What is the chemical symbol for gold?', a: 'Au' },
    { id: '6', q: 'What is the tallest mountain in the world?', a: 'Mount Everest' },
    { id: '7', q: 'What is the main component of the Sun?', a: 'Hydrogen' },
    { id: '8', q: 'How many continents are there?', a: '7' },
    { id: '9', q: 'What is the largest ocean on Earth?', a: 'Pacific Ocean' },
    { id: '10', q: 'Who wrote "Romeo and Juliet"?', a: 'William Shakespeare' }
  ];

  useEffect(() => {
    // Show shimmer for 3 seconds before displaying flashcards
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);
    
    return () => clearTimeout(timer);
  }, []);

  const onViewableItemsChanged = React.useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setActiveIndex(viewableItems[0].index);
    }
  }).current;

  const viewabilityConfig = React.useRef({
    itemVisiblePercentThreshold: 50,
  }).current;

  if (isLoading) {
    return <ShimmerLoading />;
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