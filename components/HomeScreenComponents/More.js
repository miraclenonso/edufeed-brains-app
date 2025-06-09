import { StyleSheet, Text, View, Image, Animated, Pressable, ScrollView } from 'react-native';
import React, { useRef } from 'react';
import Fonts from '../../themes/font';
import Colors from '../../themes/colors';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const More = ({ navigation }) => {
  // Create animated values array
  const scaleRefs = useRef(
    Array(5).fill(0).map(() => new Animated.Value(1))
  ).current;

  const pressIn = (index) => {
    Animated.spring(scaleRefs[index], {
      toValue: 0.98,
      friction: 5,
      useNativeDriver: true,
    }).start();
  };

  const pressOut = (index) => {
    Animated.spring(scaleRefs[index], {
      toValue: 1,
      friction: 5,
      useNativeDriver: true,
    }).start();
  };

  const moreItems = [
    {
      id: 1,
      title: "Flash Cards",
      icon: require("../../images/flash-cards-icons.png"),
      color: '#F5F5F7',
      textColor: '#333',
      screen: "FlashcardScreen"
    },
    {
      id: 2,
      title: "Topic Drill",
      icon: require("../../images/topic-drill.png"),
      color: '#F5F5F7',
      textColor: '#333',
      screen: "TopicDrillScreen"
    },
    {
      id: 3,
      title: "Genio",
      icon: require("../../images/genio-white.png"),
      color: '#F5F5F7',
      textColor: '#333',
      screen: "GenioScreen"
    }
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.header}>More</Text>
      
      <ScrollView 
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        {moreItems.map((item, index) => (
          <Pressable
            key={item.id}
            onPress={() => navigation.navigate(item.screen)}
            onPressIn={() => pressIn(index)}
            onPressOut={() => pressOut(index)}
          >
            <Animated.View 
              style={[
                styles.card, 
                { 
                  backgroundColor: item.color,
                  transform: [{ scale: scaleRefs[index] }],
                  marginRight: index === moreItems.length - 1 ? 0 : wp('3%')
                }
              ]}
            >
              <View style={styles.iconContainer}>
                <Image 
                  style={[styles.icon, { tintColor: '#555' }]} 
                  source={item.icon} 
                />
              </View>
              <Text style={[styles.cardText, { color: item.textColor }]}>
                {item.title}
              </Text>
            </Animated.View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
};

export default More;

const styles = StyleSheet.create({
  container: {
    marginTop: hp('2%'),
  },
  header: {
    marginBottom: hp('2%'),
    color: Colors.fontprimary,
    fontFamily: Fonts.primary,
    fontSize: wp("3.5%"),
    paddingHorizontal: wp('1%'),
  },
  scrollContainer: {
    paddingVertical: hp('0.5%'),
  },
  card: {
    width: wp('35%'),
    height: hp('14%'),
    borderRadius: 12,
    padding: wp('4%'),
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#E5E5EA',
    backgroundColor: '#FFF',
  },
  iconContainer: {
    width: wp('10%'),
    height: wp('10%'),
    borderRadius: wp('5%'),
    backgroundColor: 'rgba(0,0,0,0.03)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    width: wp('6%'),
    height: wp('6%'),
  },
  cardText: {
    fontFamily: Fonts.secondary,
    fontSize: wp('3.8%'),
    fontWeight: '500',
    marginTop: hp('1%'),
  },
});