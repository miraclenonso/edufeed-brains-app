import { StyleSheet, Text, View, Image, FlatList, Animated, TouchableWithoutFeedback } from 'react-native'
import React, { useRef } from 'react'
import Colors from '../../../../themes/colors'
import Fonts from '../../../../themes/font'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen'

const topics = [
  { id: '1', title: 'Atomic Structure', subtopics: 3, icon: require('../../../../assets/images/SubjectsIcons/CHEMISTRY.png') },
  { id: '2', title: 'Periodic Table', subtopics: 4, icon: require('../../../../assets/images/SubjectsIcons/CHEMISTRY.png') },
  { id: '3', title: 'Chemical Bonding', subtopics: 2, icon: require('../../../../assets/images/SubjectsIcons/CHEMISTRY.png') },
  { id: '4', title: 'Acids, Bases and Salts', subtopics: 5, icon: require('../../../../assets/images/SubjectsIcons/CHEMISTRY.png') },
  { id: '5', title: 'Organic Chemistry', subtopics: 3, icon: require('../../../../assets/images/SubjectsIcons/CHEMISTRY.png') },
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
    <TouchableWithoutFeedback onPress={()=> navigation.navigate("ViewNoteSubTopicsScreen", {title: item.title })} onPressIn={handlePressIn} onPressOut={handlePressOut}>
      <Animated.View style={[styles.noteBG, { transform: [{ scale: scaleAnim }] }]}>
        <View style={styles.noteICONUI}>
          <Image style={styles.noteICON} source={item.icon} />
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

const NOTESS = ({ searchText, navigation }) => {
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

export default NOTESS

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
    width: wp("7%"),
    height: wp("7%"),
    resizeMode: 'cover',
    borderRadius: wp("1%"),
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