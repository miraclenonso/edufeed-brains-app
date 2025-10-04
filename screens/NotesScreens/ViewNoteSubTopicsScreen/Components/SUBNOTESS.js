import { StyleSheet, Text, View, Image, FlatList, Animated, TouchableWithoutFeedback } from 'react-native'
import React, { useRef } from 'react'
import Colors from '../../../../themes/colors'
import Fonts from '../../../../themes/font'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen'

const topics = [
  { id: '1', title: 'Atomic Structure', readingtime: '3 min', icon: require('../../../../assets/images/SubjectsIcons/CHEMISTRY.png') },
  { id: '2', title: 'Periodic Table', readingtime: '1 min', icon: require('../../../../assets/images/SubjectsIcons/CHEMISTRY.png') },
  { id: '3', title: 'Chemical Bonding', readingtime: '2 min', icon: require('../../../../assets/images/SubjectsIcons/CHEMISTRY.png') },
  { id: '4', title: 'Acids, Bases and Salts', readingtime: '5 min', icon: require('../../../../assets/images/SubjectsIcons/CHEMISTRY.png') },
  { id: '5', title: 'Organic Chemistry', readingtime: '3 min', icon: require('../../../../assets/images/SubjectsIcons/CHEMISTRY.png') },
]

const TopicCard = ({ item, navigation }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.97,
      useNativeDriver: true,
      speed: 50,
      bounciness: 0,
    }).start()
  }

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      speed: 20,
      bounciness: 5,
    }).start()
  }

  return (
    <TouchableWithoutFeedback onPress={()=> navigation.navigate("ViewNoteScreen", {title: item.title })} onPressIn={handlePressIn} onPressOut={handlePressOut}>
      <Animated.View style={[styles.noteBG, { transform: [{ scale: scaleAnim }] }]}>
        <View style={styles.noteICONUI}>
          <Image style={styles.noteICON} source={item.icon} />
        </View>
        <View style={styles.textArea}>
          <Text style={styles.topicTitle}>{item.title}</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: hp("0.5%") }}>
            <Image
              source={require('../../../../assets/images/PracticeIcons/clock-icon.png')} // use your actual time icon path here
              style={styles.timeICON}
              resizeMode="contain"
            />
            <Text style={styles.subTopicCount}>{item.readingtime} read</Text>
          </View>
        </View>
        <View style={styles.noteICONUI2}>
          <Image style={styles.noteICON2} source={require("../../../../assets/images/OtherIcons/right-arrow.png")} />
        </View>
      </Animated.View>
    </TouchableWithoutFeedback>
  )
}

const SUBNOTESS = ({ searchText, navigation, topic, subject }) => {
  const filteredTopics = topics.filter((topic) =>
    topic.title.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <View style={styles.mainBG}>
      {filteredTopics.length === 0 ? (
        <View style={{ alignItems: 'center', marginTop: hp("5%") }}>
          <Text style={{ fontSize: wp("4%"), color: Colors.fontsecondary, fontFamily: Fonts.secondary }}>
            Not available
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredTopics}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <TopicCard navigation={navigation} item={item} />}
          contentContainerStyle={{ paddingBottom: 20 }}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  )
}

export default SUBNOTESS

const styles = StyleSheet.create({
  mainBG: {
    marginTop: wp("5%"),
    flex: 1,
    backgroundColor: '#ededee',
  },
  noteBG: {
    backgroundColor: 'white',
    padding: wp("2%"),
    height: wp("19%"),
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: wp("1.5%"),
    borderRadius: 10,
    marginBottom: hp("1.5%"),
    justifyContent: 'space-between',
  },
  noteICON: {
    width: wp("15%"),
    height: wp("15%"),
    resizeMode: 'stretch',
    borderRadius: 10,
  },
  noteICONUI: {
    height: wp("15%"),
    width: wp("15%"),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FDA863',
    borderRadius: 10,
  },
  textArea: {
    marginLeft: wp("4%"),
    flex: 1,
  },
  topicTitle: {
    fontSize: wp("4.2%"),
    fontFamily: Fonts.primary,
    color: Colors.fontprimary,
  },
  subTopicCount: {
    fontSize: wp("3.5%"),
    fontFamily: Fonts.secondary,
    color: Colors.fontsecondary,
  },
  noteICON2: {
    tintColor: Colors.fontsecondary,
    height: wp("6.5%"),
    width: wp("6.5%"),
    resizeMode: 'contain',
  },
  noteICONUI2: {
    paddingRight: wp("2%"),
    justifyContent: 'center',
    alignItems: 'center',
  },
  timeICON: {
    tintColor: Colors.fontsecondary,
    width: wp("3.5%"),
    height: wp("3.5%"),
    marginRight: wp("1%") ,
  }
})