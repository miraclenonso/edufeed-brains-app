import { StyleSheet, Text, View, Image, FlatList, Animated, Pressable } from 'react-native'
import React, { useRef, useEffect, useState } from 'react'
import LinearGradient from 'react-native-linear-gradient'
import Colors from '../../../../themes/colors'
import Fonts from '../../../../themes/font'
import LottieView from 'lottie-react-native'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen'
import { searchData } from '../../../../data/SearchData'

const ResultGroup = ({ query, navigation }) => {
  const [filteredData, setFilteredData] = useState([])
  const [showNoResults, setShowNoResults] = useState(false)

  // Function to highlight matching text
  const getHighlightedText = (text, highlight) => {
    if (!highlight.trim()) return <Text>{text}</Text>;
    
    const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
    return (
      <Text>
        {parts.map((part, i) => (
          part.toLowerCase() === highlight.toLowerCase() ? (
            <Text key={i} style={styles.highlightedText}>
              {part}
            </Text>
          ) : (
            <Text key={i}>{part}</Text>
          )
        ))}
      </Text>
    );
  };

  // SUBJECT TABLE NAMES
  const subjectTableMap = {
    "English Language": "flashcards_utme_english_language",
    "Mathematics": "flashcards_utme_mathematics",
    "Biology": "flashcards_utme_biology",
    "Chemistry": "flashcards_utme_chemistry",
    "Physics": "flashcards_utme_physics",
    "Literature in English": "flashcards_utme_literature",
    "Government": "flashcards_utme_government",
    "CRS": "flashcards_utme_crs",
    "IRS": "flashcards_utme_irs",
    "Commerce": "flashcards_utme_commerce",
    "Accounting": "flashcards_utme_accounting",
    "Economics": "flashcards_utme_economics",
    "Geography": "flashcards_utme_geography",
    "Agricultural Science": "flashcards_utme_agriculture",
  };

  useEffect(() => {
    if (query.trim() === '') {
      setFilteredData([
        {
          id: 'default-notes',
          title: 'Notes',
          actionText: 'Read Note',
          icon: require('../../../../assets/images/OtherIcons/notes-icon-2.png'),
          colors: ['#E97051', '#F28F6B'],
          type: 'note',
        },
        {
          id: 'default-flashcards',
          title: 'Flashcards',
          actionText: 'Take Flashcard',
          icon: require('../../../../assets/images/OtherIcons/flash-cards-icons.png'),
          colors: ['#5561F2', '#8891F7'],
          type: 'flashcard',
        },
      ])
      setShowNoResults(false)
    } else {
      // ✅ UPDATED SEARCH FILTER — now includes 'topic'
      const results = searchData.filter(item => {
        const lowerQuery = query.toLowerCase();
        return (
          (item.title && item.title.toLowerCase().includes(lowerQuery)) ||
          (item.subject && item.subject.toLowerCase().includes(lowerQuery)) ||
          (item.topic && item.topic.toLowerCase().includes(lowerQuery)) // ✅ added topic search
        );
      });

      if (results.length === 0) {
        setShowNoResults(true);
        setFilteredData([]);
      } else {
        setShowNoResults(false);
        const formattedResults = results.map((item, index) => ({
          id: `${item.type}-${item.title}-${index}`,
          title: item.title,
          subject: item.subject,
          type: item.type,
          topic: item.topic || null,
          icon: item.icon || null,
          noteid: item.noteid || null,
          actionText: item.type === 'flashcard' ? 'Take Flashcard' : 'Read Note',
          icon: item.type === 'flashcard' 
            ? require('../../../../assets/images/OtherIcons/flash-cards-icons.png')
            : require('../../../../assets/images/OtherIcons/notes-icon-2.png'),
          colors: item.type === 'flashcard' 
            ? ['#5561F2', '#8891F7'] 
            : ['#E97051', '#F28F6B'],
        }));
        setFilteredData(formattedResults);
      }
    }
  }, [query]);

  const handleItemPress = (item) => {
    if (item.topic) {
      if (item.type === 'flashcard') {
        const tableName = subjectTableMap[item.subject || ''];
        navigation.navigate("FlashcardScreen", {
          tableName: tableName,
          subject: item.subject || '',
          topic: item.topic,
          questionCount: 20,
        });
      } else {
        navigation.navigate('ViewNoteScreen', {
          title: item.title,
          subject: item.subject || '',
          icon: item.icon, 
          noteid: item.noteid,
        });
      }
    } else {
      if (item.type === 'flashcard') {
        const tableName = subjectTableMap[item.subject || ''];
        navigation.navigate("FlashcardScreen", {
          tableName: tableName,
          subject: item.subject || '',
          topic: item.topic,
          questionCount: 20,
        });
      } else {
        navigation.navigate('ViewNoteSubTopicsScreen', {
          title: item.title,
          subject: item.subject || '',
          type: item.type
        });
      }
    }
  };

  const Card = ({ item }) => {
    const scaleAnim = useRef(new Animated.Value(1)).current;
    const opacityAnim = useRef(new Animated.Value(1)).current;

    const handlePressIn = () => {
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 0.98,
          useNativeDriver: true,
          speed: 30,
          bounciness: 2,
        }),
        Animated.timing(opacityAnim, {
          toValue: 0.9,
          duration: 100,
          useNativeDriver: true,
        }),
      ]).start();
    };

    const handlePressOut = () => {
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          useNativeDriver: true,
          speed: 20,
          bounciness: 8,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 150,
          useNativeDriver: true,
        }),
      ]).start();
    };

    return (
      <Pressable
        activeOpacity={0.9}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={() => handleItemPress(item)}
        style={styles.cardWrapper}
      >
        <Animated.View
          style={[
            styles.cardContainer,
            {
              transform: [{ scale: scaleAnim }],
              opacity: opacityAnim,
            },
          ]}
        >
          <LinearGradient colors={item.colors} style={styles.iconContainer}>
            <Image style={styles.icon} source={item.icon} />
          </LinearGradient>
          <View style={styles.textContainer}>
            <Text style={styles.title}>
              {getHighlightedText(item.title, query)}
            </Text>
            {item.subject ? (
              <Text style={styles.subject}>
                {getHighlightedText(item.subject, query)}
              </Text>
            ) : null}
            {item.topic ? (
              <Text style={styles.topic}>
                Topic: {getHighlightedText(item.topic, query)}
              </Text>
            ) : null}
            <Text style={styles.subtitle}>{item.actionText}</Text>
          </View>
          <View style={styles.arrowContainer}>
            <Image
              style={styles.arrow}
              source={require("../../../../assets/images/OtherIcons/right-arrow.png")}
            />
          </View>
        </Animated.View>
      </Pressable>
    );
  };

  return (
    <View style={styles.screen}>
      {showNoResults ? (
        <View style={styles.noResultsContainer}>
          <LottieView
            style={styles.noNotLotIcon}
            source={require("../../../../assets/lottie/not-found.json")}
            autoPlay
            loop={false}
          />
          <Text style={styles.noResultsText}>No results found for "{query}"</Text>
          <Text style={styles.noResultsSubtext}>Try different keywords</Text>
        </View>
      ) : (
        <FlatList
          data={filteredData}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <Card item={item} />}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

export default ResultGroup;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingTop: hp('3%'),
    paddingHorizontal: wp('1%'),
    marginTop: wp("5%"),
  },
  listContainer: {
    paddingBottom: hp('3%'),
  },
  cardWrapper: {
    marginBottom: hp('2%'),
  },
  cardContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 16,
    padding: wp('4%'),
    marginHorizontal: wp('1%'),
  },
  iconContainer: {
    height: wp('14%'),
    width: wp('14%'),
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    width: wp('7%'),
    height: wp('7%'),
    resizeMode: 'contain',
  },
  textContainer: {
    flex: 1,
    marginLeft: wp('4%'),
    marginRight: wp('2%'),
  },
  title: {
    fontSize: wp('4.5%'),
    fontFamily: Fonts.primary,
    color: Colors.fontprimary,
  },
  subject: {
    fontSize: wp('3.5%'),
    fontFamily: Fonts.secondary,
    color: Colors.fontsecondary,
    marginTop: hp('0.3%'),
    opacity: 0.8,
  },
  topic: {
    fontSize: wp('3.2%'),
    fontFamily: Fonts.secondary,
    color: Colors.fontsecondary,
    marginTop: hp('0.3%'),
    opacity: 0.6,
    fontStyle: 'italic',
  },
  subtitle: {
    fontSize: wp('3.8%'),
    fontFamily: Fonts.secondary,
    color: Colors.fontsecondary,
    marginTop: hp('0.8%'),
    opacity: 0.7,
  },
  arrowContainer: {
    width: wp('8%'),
    height: wp('8%'),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: '#F5F5F7',
  },
  arrow: {
    tintColor: Colors.fontsecondary,
    height: wp('5%'),
    width: wp('5%'),
    resizeMode: 'contain',
  },
  noResultsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: wp('10%'),
  },
  noResultsText: {
    fontSize: wp('4.5%'),
    fontFamily: Fonts.primary,
    color: Colors.fontprimary,
    textAlign: 'center',
    marginBottom: hp('1%'),
  },
  noResultsSubtext: {
    fontSize: wp('3.8%'),
    fontFamily: Fonts.secondary,
    color: Colors.fontsecondary,
    opacity: 0.7,
    textAlign: 'center',
    marginBottom: hp('12%'),
  },
  noNotLotIcon: {
    height: wp("45%"),
    width: wp("45%"),
  },
  highlightedText: {
    backgroundColor: '#FFF176',
    color: Colors.fontprimary,
  },
});
