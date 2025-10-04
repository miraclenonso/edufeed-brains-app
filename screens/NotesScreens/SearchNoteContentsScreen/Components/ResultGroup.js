import { StyleSheet, Text, View, FlatList, Animated, Pressable, Image as RNImage } from 'react-native'
import React, { useRef, useEffect, useState } from 'react'
import LinearGradient from 'react-native-linear-gradient'
import Colors from '../../../../themes/colors'
import Fonts from '../../../../themes/font'
import LottieView from 'lottie-react-native'
import FastImage from '@d11/react-native-fast-image'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen'
import { noteSearchData } from '../../../../data/noteSearchData'

const subjectImageMap = {
  Mathematics: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/MATH.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL01BVEguanBnIiwiaWF0IjoxNzU0OTE3MTUzLCJleHAiOjE3NTIyOTE3MTUzfQ.O8hjb_GvHaVUOAks3BiolDiWL-onJY9A4hy6d_Yjxj8',
  English: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/ENGLISH.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0VOR0xJU0guanBnIiwiaWF0IjoxNzU0OTE3NDIxLCJleHAiOjgwNjIxMTc0MjF9.5NatOM2EZY_iJEEi4QOVAKu0Pl3PWK16WKw27TZCp4E',
  Biology: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/BIOLOGY.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0JJT0xPR1kuanBnIiwiaWF0IjoxNzU0OTE3NjEwLCJleHAiOjgwNjIxMTc2MTB9.cr_NkjKFCA0o-5YhoqS78ea9Tw60wvUpT_GgQJgoBpc',
  Chemistry: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/CHEMISTRY.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0NIRU1JU1RSWS5qcGciLCJpYXQiOjE3NTQ5MTc3NTIsImV4cCI6ODA2MjExNzc1Mn0.e7t42L_epE3NBJ5j8NxJr0KVLuNnhwBKtSisWZwr2Yg',
  Physics: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/PHYSICS.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL1BIWVNJQ1MuanBnIiwiaWF0IjoxNzU0OTE3OTIzLCJleHAiOjgwNjIxMTc5MjN9.AjUx9qWo_jYTH3W7QtgW33hhFGOdPGB832_X76Nvqr0',
  Economics: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/ECONOMICS.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0VDT05PTUlDUy5qcGciLCJpYXQiOjE3NTQ5MTgwNjYsImV4cCI6ODA2MjExODA2Nn0.cjJJ8vQxwpwvBSE2BobiYR1g9GQcVYSYdLZ7bju1gro',
  Government: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/GOVERNMENT.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0dPVkVSTk1FTlQuanBnIiwiaWF0IjoxNzU0OTE4MjMyLCJleHAiOjgwNjIxMTgyMzJ9.7hU25XaQ2GxB_OiHP5z5c3DM4Qfgh2jZIrZlsTyxjyA',
  Account: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/ACCOUNT.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0FDQ09VTlQuanBnIiwiaWF0IjoxNzU0OTE4Mzk5LCJleHAiOjgwNjIxMTgzOTl9.GYpyMh7W6C-TBlZq6KZO81EGpaCMn900Zh5PRz6fOpg',
  Commerce: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/COMMERCE.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0NPTU1FUkNFLnBuZyIsImlhdCI6MTc1NDkxODU4MCwiZXhwIjo4MDYyMTE4NTgwfQ.9lMXmQoXxH3ldGPDisCn8PMSziEuJjgA1uNowFRjCbY',
  'Lit in Eng': 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/LITINENG.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0xJVElORU5HLnBuZyIsImlhdCI6MTc1NDkxODk5MiwiZXhwIjo4MDYyMTE4OTkyfQ.O6DX3ftvec6ebV7aY9UBsitKSelAcw_7_f2fwLQRgr0',
  Geography: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/GEOGRAPHY.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0dFT0dSQVBIWS5wbmciLCJpYXQiOjE3NTQ5MTkxNDUsImV4cCI6ODA2MjExOTE0NX0.bYJCf_6srpmcKatBAJtvtmJ45325TWhjhpGzJadvUKU',
  'Agric Science': 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/AGRICSCIENCE.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0FHUklDU0NJRU5DRS5wbmciLCJpYXQiOjE3NTQ5MTkyODAsImV4cCI6ODA2MjExOTI4MH0.5uw6lkMckY51Fv2LeJTIc060UE5ILjJm-8vSI3K_j98',
  CRS: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/CRS.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0NSUy5wbmciLCJpYXQiOjE3NTQ5MTk0MzAsImV4cCI6ODA2MjExOTQzMH0.aGqjUJZCYXQ0NjbyRWQdrzq5vTl8mAsygx9Ycr5Tdf0',
  IRS: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/IRS.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0lSUy5wbmciLCJpYXQiOjE3NTQ5MTk3MTAsImV4cCI6ODA2MjExOTcxMH0.3hVH3T_7EzrgjGUDtXOlrc0Cev9mr99UCctm_19X87o',
}

const ResultGroup = ({ query, navigation }) => {
  const [filteredData, setFilteredData] = useState([])
  const [showNoResults, setShowNoResults] = useState(false)

  const getHighlightedText = (text, highlight) => {
    if (!highlight.trim()) return <Text>{text}</Text>
    const parts = text.split(new RegExp(`(${highlight})`, 'gi'))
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
    )
  }

  useEffect(() => {
    if (query.trim() === '') {
      setFilteredData([])
      setShowNoResults(false)
    } else {
      const results = noteSearchData.filter(item =>
        item.type === 'note' &&
        (
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.subject.toLowerCase().includes(query.toLowerCase()) ||
          (item.topic && item.topic.toLowerCase().includes(query.toLowerCase()))
        )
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
          icon: { uri: subjectImageMap[item.subject] || '' },
          noteid: item.noteid || null,
          actionText: item.noteid ? 'Read Note' : 'Open Subtopics',
          colors: [Colors.bgsecondary, Colors.bgsecondary],
        }))
        setFilteredData(formattedResults)
      }
    }
  }, [query])

  const handleItemPress = (item) => {
    if (item.noteid && item.topic) {
      navigation.navigate('ViewNoteScreen', {
        title: item.title,
        subject: item.subject || '',
        icon: item.icon,
        noteid: item.noteid,
      })
    } else {
      navigation.navigate('ViewNoteSubTopicsScreen', {
        title: item.title,
        subject: item.subject || '',
        type: item.type,
      })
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
            {item.subject && <Text style={styles.subject}>{getHighlightedText(item.subject, query)}</Text>}
            {item.topic && <Text style={styles.topic}>Topic: {getHighlightedText(item.topic, query)}</Text>}
            <Text style={styles.subtitle}>{item.actionText}</Text>
          </View>
          <View style={styles.arrowContainer}>
            <RNImage style={styles.arrow} source={require("../../../../assets/images/OtherIcons/right-arrow.png")} />
          </View>
        </Animated.View>
      </Pressable>
    )
  }

  return (
    <View style={styles.screen}>
      {showNoResults ? (
        <View style={styles.noResultsContainer}>
          <LottieView style={styles.noNotLotIcon} source={require("../../../../assets/lottie/not-found.json")} autoPlay loop={false} />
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
  listContainer: { paddingBottom: hp('3%') },
  cardWrapper: { marginBottom: hp('2%') },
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
