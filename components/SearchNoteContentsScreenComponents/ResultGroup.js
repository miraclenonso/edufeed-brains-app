import { StyleSheet, Text, View, FlatList, Animated, Pressable, Image as RNImage } from 'react-native'
import React, { useRef, useEffect, useState } from 'react'
import LinearGradient from 'react-native-linear-gradient'
import Colors from '../../themes/colors'
import Fonts from '../../themes/font'
import LottieView from 'lottie-react-native'
import FastImage from '@d11/react-native-fast-image'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen'
import { noteSearchData } from '../../data/noteSearchData'

// Subject image URL map
const subjectImageMap = {
  Mathematics: 'https://iili.io/JZMgob9.jpg',
  English: 'https://iili.io/JZMQ9M7.jpg',
  Biology: 'https://iili.io/JZMmAjj.jpg',
  Chemistry: 'https://iili.io/JZVJBdN.jpg',
  Physics: 'https://iili.io/JZVc4v2.jpg',
  Economics: 'https://iili.io/JZVKLLF.jpg',
  Government: 'https://iili.io/JZVw6yg.jpg',
  Account: 'https://iili.io/JZVGJUJ.jpg',
  Commerce: 'https://i.ibb.co/4wzVkQRZ/20250603-150352-0000-1.png',
  'Lit in Eng': 'https://i.ibb.co/Y4gcq54D/20250603-145949-0000-1.png',
  Geography: 'https://i.ibb.co/SDm0Gs5k/20250603-145503-0000-1.png',
  'Agric Science': 'https://i.ibb.co/yDCQ432/20250603-151037-0000-1.png',
  CRS: 'https://i.ibb.co/zhhKjK3b/20250603-150729-0000-1.png',
  IRS: 'https://i.ibb.co/rKK4G6W0/20250603-151407-0000-1.png',
}

const ResultGroup = ({ query, navigation }) => {
  const [filteredData, setFilteredData] = useState([])
  const [showNoResults, setShowNoResults] = useState(false)

  const getHighlightedText = (text, highlight) => {
    if (!highlight.trim()) return <Text>{text}</Text>;

    const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
    return (
      <Text>
        {parts.map((part, i) =>
          part.toLowerCase() === highlight.toLowerCase() ? (
            <Text key={i} style={styles.highlightedText}>{part}</Text>
          ) : (
            <Text key={i}>{part}</Text>
          )
        )}
      </Text>
    );
  }

  useEffect(() => {
    if (query.trim() === '') {
      setFilteredData([])
      setShowNoResults(false)
    } else {
      const results = noteSearchData.filter(
        item =>
          item.type === 'note' &&
          (item.title.toLowerCase().includes(query.toLowerCase()) ||
            item.subject.toLowerCase().includes(query.toLowerCase()))
      )

      if (results.length === 0) {
        setShowNoResults(true)
        setFilteredData([])
      } else {
        setShowNoResults(false)
        const formattedResults = results.map((item, index) => ({
          id: `${item.type}-${item.title}-${index}`,
          title: item.title,
          subject: item.subject,
          type: item.type,
          topic: item.topic || null,
          actionText: 'Read Note',
          icon: { uri: subjectImageMap[item.subject] || '' },
          colors: [Colors.bgsecondary, Colors.bgsecondary],
        }))
        setFilteredData(formattedResults)
      }
    }
  }, [query])

  const handleItemPress = (item) => {
    if (item.topic) {
      navigation.navigate('ViewNoteScreen', {
        title: item.title,
        subject: item.subject || '',
        type: item.type,
        topic: item.topic
      });
    } else {
      navigation.navigate('ViewNoteSubTopicsScreen', {
        title: item.title,
        subject: item.subject || '',
        type: item.type
      });
    }
  }

  const Card = ({ item }) => {
    const scaleAnim = useRef(new Animated.Value(1)).current
    const opacityAnim = useRef(new Animated.Value(1)).current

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
        })
      ]).start()
    }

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
        })
      ]).start()
    }

    return (
      <Pressable
        activeOpacity={0.9}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={() => handleItemPress(item)}
        style={styles.cardWrapper}
      >
        <Animated.View style={[
          styles.cardContainer,
          { transform: [{ scale: scaleAnim }], opacity: opacityAnim }
        ]}>
          <LinearGradient colors={item.colors} style={styles.iconContainer}>
            <FastImage style={styles.icon} source={item.icon} resizeMode={FastImage.resizeMode.contain} />
          </LinearGradient>
          <View style={styles.textContainer}>
            <Text style={styles.title}>{getHighlightedText(item.title, query)}</Text>
            {item.subject && (
              <Text style={styles.subject}>{getHighlightedText(item.subject, query)}</Text>
            )}
            {item.topic && (
              <Text style={styles.topic}>Topic: {getHighlightedText(item.topic, query)}</Text>
            )}
            <Text style={styles.subtitle}>{item.actionText}</Text>
          </View>
          <View style={styles.arrowContainer}>
            <RNImage style={styles.arrow} source={require("../../images/right-arrow.png")} />
          </View>
        </Animated.View>
      </Pressable>
    )
  }

  return (
    <View style={styles.screen}>
      {showNoResults ? (
        <View style={styles.noResultsContainer}>
          <LottieView style={styles.noNotLotIcon} source={require("../../lottie/not-found.json")} autoPlay loop={false} />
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
  )
}

export default ResultGroup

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
    width: wp('14%'),
    height: wp('14%'),
    borderRadius: 12,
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
})