import { StyleSheet, Text, View, Image, FlatList, Animated, TouchableWithoutFeedback } from 'react-native'
import React, { useRef } from 'react'
import Colors from '../../../../themes/colors'
import Fonts from '../../../../themes/font'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen'
import { physicsTopics, chemistryTopics } from '../../../../data/NoteTopicsData/UTMETopicsData'


const TopicCard = ({ item, navigation, subject }) => {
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
    <TouchableWithoutFeedback onPress={()=> navigation.navigate("ViewNoteSubTopicsScreen", {title: item.title, subject: subject })} onPressIn={handlePressIn} onPressOut={handlePressOut}>
      <Animated.View style={[styles.noteBG, { transform: [{ scale: scaleAnim }] }]}>
        <View style={styles.noteICONUI}>
          <Image style={styles.noteICON} source={{ uri: item.icon }} />
        </View>
        <View style={styles.textArea}>
          <Text style={styles.topicTitle}>{item.title}</Text>
          <Text style={styles.subTopicCount}>{item.subtopics} subtopic{item.subtopics > 1 ? 's' : ''}</Text>
        </View>
        <View style={styles.noteICONUI2}>
          <Image style={styles.noteICON2} source={require("../../../../assets/images/OtherIcons/right-arrow.png")} />
        </View>
      </Animated.View>
    </TouchableWithoutFeedback>
  )
}

const NOTEUTME = ({ searchText, navigation, subject }) => {

  let topics = [];
  if (subject === "Physics") topics = physicsTopics;
  if (subject === "Chemistry") topics = chemistryTopics;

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
          renderItem={({ item }) => <TopicCard navigation={navigation} item={item} subject={subject} />}
          contentContainerStyle={{ paddingBottom: 20 }}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  )
}

export default NOTEUTME

const styles = StyleSheet.create({
  mainBG: {
    marginTop: wp("5%"),
    flex: 1,
    backgroundColor: Colors.bgprimary,
  },
  noteBG: {
    backgroundColor: 'white',
    padding: wp("2%"),
    minHeight: wp("19%"),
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
    backgroundColor: Colors.bgsecondary,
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
    marginTop: hp("0.5%"),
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
  }
})