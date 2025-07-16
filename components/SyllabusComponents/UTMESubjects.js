import React, { useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Pressable,
  Image,
  Animated,
  FlatList,
} from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import Colors from '../../themes/colors';
import Fonts from '../../themes/font';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

const subjects = [
  {
    id: 'math',
    title: 'Mathematics',
    icon: { uri: 'https://iili.io/JZMgob9.jpg' },
  },
  {
    id: 'eng',
    title: 'English',
    icon: { uri: 'https://iili.io/JZMQ9M7.jpg' },
  },
  {
    id: 'bio',
    title: 'Biology',
    icon: { uri: 'https://iili.io/JZMmAjj.jpg' },
  },
  {
    id: 'chem',
    title: 'Chemistry',
    icon: { uri: 'https://iili.io/JZVJBdN.jpg' },
  },
  {
    id: 'phy',
    title: 'Physics',
    icon: { uri: 'https://iili.io/JZVc4v2.jpg' },
  },
  {
    id: 'econ',
    title: 'Economics',
    icon: { uri: 'https://iili.io/JZVKLLF.jpg' },
  },
  {
    id: 'govt',
    title: 'Government',
    icon: { uri: 'https://iili.io/JZVw6yg.jpg' },
  },
  {
    id: 'acct',
    title: 'Accounting',
    icon: { uri: 'https://iili.io/JZVGJUJ.jpg' },
  },
  {
    id: 'comm',
    title: 'Commerce',
    icon: { uri: 'https://i.ibb.co/4wzVkQRZ/20250603-150352-0000-1.png' },
  },
  {
    id: 'lit',
    title: 'Lit in Eng',
    icon: { uri: 'https://i.ibb.co/Y4gcq54D/20250603-145949-0000-1.png' },
  },
  {
    id: 'geo',
    title: 'Geography',
    icon: { uri: 'https://i.ibb.co/SDm0Gs5k/20250603-145503-0000-1.png' },
  },
  {
    id: 'agric',
    title: 'Agric Science',
    icon: { uri: 'https://i.ibb.co/yDCQ432/20250603-151037-0000-1.png' },
  },
  {
    id: 'crs',
    title: 'CRS',
    icon: { uri: 'https://i.ibb.co/zhhKjK3b/20250603-150729-0000-1.png' },
  },
  {
    id: 'irs',
    title: 'IRS',
    icon: { uri: 'https://i.ibb.co/rKK4G6W0/20250603-151407-0000-1.png' },
  },
];

const UTMESubjects = ({ navigation, searchText }) => {
  const lowerSearch = searchText.toLowerCase();

  const filteredSubjects = subjects.filter(
    (subject) =>
      subject.title.toLowerCase().includes(lowerSearch) ||
      subject.id.toLowerCase().includes(lowerSearch)
  );

  const renderItem = ({ item }) => (
    <SubjectCard item={item} navigation={navigation} />
  );

  if (filteredSubjects.length === 0) {
    return (
      <View style={[styles.container, styles.noResultsContainer]}>
        <Text style={styles.noResultsText}>No results found</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={filteredSubjects}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    />
  );
};

const SubjectCard = ({ item, navigation }) => {
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(1)).current;

  const pressIn = () => {
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 0.98,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 0.9,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const pressOut = () => {
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handlePress = () =>
    navigation.navigate('ViewSyllabusScreen', {
      Subject: item.title,
      imgUrl: item.icon.uri,
    });

  return (
    <Pressable
      onPressIn={pressIn}
      onPressOut={pressOut}
      onPress={handlePress}
      style={styles.cardWrapper}
    >
      <Animated.View
        style={[styles.cardContainer, { transform: [{ scale }], opacity }]}
      >
        <View style={styles.iconContainer}>
          <FastImage source={item.icon} style={styles.icon} />
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.subtitle}>View Syllabus</Text>
        </View>

        <View style={styles.arrowContainer}>
          <Image
            source={require('../../images/right-arrow.png')}
            style={styles.arrow}
          />
        </View>
      </Animated.View>
    </Pressable>
  );
};

export default UTMESubjects;

const styles = StyleSheet.create({
  container: {
    paddingTop: wp('3%'),
    paddingHorizontal: wp('1%'),
    marginTop: wp('5%'),
    paddingBottom: wp('6%'),
  },
  cardWrapper: {
    marginBottom: wp('4%'),
  },
  cardContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: wp('4%'),
    marginHorizontal: wp('1%'),
  },
  iconContainer: {
    height: wp('14%'),
    width: wp('14%'),
    borderRadius: 13,
    backgroundColor: '#F2F2F2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    width: wp('14%'),
    height: wp('14%'),
    resizeMode: 'contain',
    borderRadius: 13,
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
  subtitle: {
    fontSize: wp('3.8%'),
    fontFamily: Fonts.secondary,
    color: Colors.fontsecondary,
    marginTop: wp('0.8%'),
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
    width: wp('5%'),
    height: wp('5%'),
    resizeMode: 'contain',
  },
  noResultsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noResultsText: {
    fontSize: wp('4.5%'),
    color: Colors.fontsecondary,
    fontFamily: Fonts.primary,
  },
});
