import { StyleSheet, Text, View, Image, FlatList, Animated, TouchableWithoutFeedback } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import Colors from '../../../../themes/colors'
import Fonts from '../../../../themes/font'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen'
import dayjs from 'dayjs'
import NoHistory from './NoHistory'
import { getNoteHistory } from '../../../../storage/noteHistory'

const TopicCard = ({ item, navigation }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.97,
      useNativeDriver: true,
      speed: 50,
      bounciness: 0,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      speed: 20,
      bounciness: 5,
    }).start();
  };

  const handlePress = () => {
    navigation.navigate('ViewNoteScreen', {
      title: item.title,
      icon: item.icon,
      subject: item.subject,
      noteid: item.noteid,
    });
  }

  

  const timeAgo = dayjs(item.timestamp).fromNow(true);

  return (
    <TouchableWithoutFeedback onPressIn={handlePressIn} onPressOut={handlePressOut} onPress={handlePress} >
      <Animated.View style={[styles.noteBG, { transform: [{ scale: scaleAnim }] }]}>
        <View style={styles.noteICONUI}>
          <Image style={styles.noteICON} source={{ uri: item.icon }} />
        </View>
        <View style={styles.textArea}>
          <Text style={styles.topicTitle}>{item.title}</Text>
          <View style={styles.lastReadContainer}>
            <Image
              source={require('../../../../assets/images/PracticeIcons/clock-icon.png')}
              style={styles.timeICON}
              resizeMode="contain"
            />
            <Text style={styles.lastReadText}>Last read: {timeAgo} ago</Text>
          </View>
          <Text style={styles.subjectTXT}>{item.subject}</Text>
        </View>
        <View style={styles.noteICONUI2}>
          <Image style={styles.noteICON2} source={require('../../../../assets/images/OtherIcons/right-arrow.png')} />
        </View>
      </Animated.View>
    </TouchableWithoutFeedback>
  );
};

const History = ({ searchText, navigation, topics, setTopics }) => {
  const [isLoading, setIsLoading] = useState(true); // Controls delay

  useEffect(() => {
    const timer = setTimeout(() => {
      const history = getNoteHistory();
      setTopics(history);
      setIsLoading(false);
    }, 50); // 2-second delay

    return () => clearTimeout(timer);
  }, []);

  const filteredTopics = topics.filter((topic) =>
    topic.title.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <View style={styles.mainBG}>
      {isLoading ? null : topics.length === 0 ? (
        <NoHistory />
      ) : filteredTopics.length === 0 ? (
        <View style={{ alignItems: 'center', marginTop: hp("5%") }}>
          <Text style={{ fontSize: wp("4%"), color: Colors.fontsecondary, fontFamily: Fonts.secondary }}>
            Not available
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredTopics}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => <TopicCard item={item} navigation={navigation} />}
          contentContainerStyle={{ paddingBottom: 20 }}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  )
}

export default History

const styles = StyleSheet.create({
  mainBG: {
    marginTop: wp("5%"),
    paddingBottom: wp("13%"),
    flex: 1,
    backgroundColor: '#ededee',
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
    resizeMode: 'cover',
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
    marginRight: wp("1%"),
  },
  lastReadContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: hp('0.5%'),
  },
  lastReadText: {
    fontSize: wp('3.5%'),
    fontFamily: Fonts.secondary,
    color: Colors.fontsecondary,
  },
  subjectTXT: {
    fontSize: wp('3%'),
    fontFamily: Fonts.italic,
    color: Colors.fontsecondary,
  },
});
