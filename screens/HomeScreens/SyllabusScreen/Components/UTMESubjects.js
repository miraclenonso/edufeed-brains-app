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
import Colors from '../../../../themes/colors';
import Fonts from '../../../../themes/font';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

const subjects = [
  {
    id: 'math',
    title: 'Mathematics',
    icon: { uri: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/MATH.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL01BVEguanBnIiwiaWF0IjoxNzU0OTE3MTUzLCJleHAiOjE3NTIyOTE3MTUzfQ.O8hjb_GvHaVUOAks3BiolDiWL-onJY9A4hy6d_Yjxj8' },
  },
  {
    id: 'eng',
    title: 'English',
    icon: { uri: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/ENGLISH.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0VOR0xJU0guanBnIiwiaWF0IjoxNzU0OTE3NDIxLCJleHAiOjgwNjIxMTc0MjF9.5NatOM2EZY_iJEEi4QOVAKu0Pl3PWK16WKw27TZCp4E' },
  },
  {
    id: 'bio',
    title: 'Biology',
    icon: { uri: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/BIOLOGY.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0JJT0xPR1kuanBnIiwiaWF0IjoxNzU0OTE3NjEwLCJleHAiOjgwNjIxMTc2MTB9.cr_NkjKFCA0o-5YhoqS78ea9Tw60wvUpT_GgQJgoBpc' },
  },
  {
    id: 'chem',
    title: 'Chemistry',
    icon: { uri: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/CHEMISTRY.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0NIRU1JU1RSWS5qcGciLCJpYXQiOjE3NTQ5MTc3NTIsImV4cCI6ODA2MjExNzc1Mn0.e7t42L_epE3NBJ5j8NxJr0KVLuNnhwBKtSisWZwr2Yg' },
  },
  {
    id: 'phy',
    title: 'Physics',
    icon: { uri: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/PHYSICS.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL1BIWVNJQ1MuanBnIiwiaWF0IjoxNzU0OTE3OTIzLCJleHAiOjgwNjIxMTc5MjN9.AjUx9qWo_jYTH3W7QtgW33hhFGOdPGB832_X76Nvqr0' },
  },
  {
    id: 'econ',
    title: 'Economics',
    icon: { uri: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/ECONOMICS.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0VDT05PTUlDUy5qcGciLCJpYXQiOjE3NTQ5MTgwNjYsImV4cCI6ODA2MjExODA2Nn0.cjJJ8vQxwpwvBSE2BobiYR1g9GQcVYSYdLZ7bju1gro' },
  },
  {
    id: 'govt',
    title: 'Government',
    icon: { uri: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/GOVERNMENT.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0dPVkVSTk1FTlQuanBnIiwiaWF0IjoxNzU0OTE4MjMyLCJleHAiOjgwNjIxMTgyMzJ9.7hU25XaQ2GxB_OiHP5z5c3DM4Qfgh2jZIrZlsTyxjyA' },
  },
  {
    id: 'acct',
    title: 'Accounting',
    icon: { uri: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/ACCOUNT.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0FDQ09VTlQuanBnIiwiaWF0IjoxNzU0OTE4Mzk5LCJleHAiOjgwNjIxMTgzOTl9.GYpyMh7W6C-TBlZq6KZO81EGpaCMn900Zh5PRz6fOpg' },
  },
  {
    id: 'comm',
    title: 'Commerce',
    icon: { uri: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/COMMERCE.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0NPTU1FUkNFLnBuZyIsImlhdCI6MTc1NDkxODU4MCwiZXhwIjo4MDYyMTE4NTgwfQ.9lMXmQoXxH3ldGPDisCn8PMSziEuJjgA1uNowFRjCbY' },
  },
  {
    id: 'lit',
    title: 'Lit in Eng',
    icon: { uri: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/LITINENG.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0xJVElORU5HLnBuZyIsImlhdCI6MTc1NDkxODk5MiwiZXhwIjo4MDYyMTE4OTkyfQ.O6DX3ftvec6ebV7aY9UBsitKSelAcw_7_f2fwLQRgr0' },
  },
  {
    id: 'geo',
    title: 'Geography',
    icon: { uri: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/GEOGRAPHY.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0dFT0dSQVBIWS5wbmciLCJpYXQiOjE3NTQ5MTkxNDUsImV4cCI6ODA2MjExOTE0NX0.bYJCf_6srpmcKatBAJtvtmJ45325TWhjhpGzJadvUKU' },
  },
  {
    id: 'agric',
    title: 'Agric Science',
    icon: { uri: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/AGRICSCIENCE.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0FHUklDU0NJRU5DRS5wbmciLCJpYXQiOjE3NTQ5MTkyODAsImV4cCI6ODA2MjExOTI4MH0.5uw6lkMckY51Fv2LeJTIc060UE5ILjJm-8vSI3K_j98' },
  },
  {
    id: 'crs',
    title: 'CRS',
    icon: { uri: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/CRS.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0NSUy5wbmciLCJpYXQiOjE3NTQ5MTk0MzAsImV4cCI6ODA2MjExOTQzMH0.aGqjUJZCYXQ0NjbyRWQdrzq5vTl8mAsygx9Ycr5Tdf0' },
  },
  {
    id: 'irs',
    title: 'IRS',
    icon: { uri: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/IRS.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0lSUy5wbmciLCJpYXQiOjE3NTQ5MTk3MTAsImV4cCI6ODA2MjExOTcxMH0.3hVH3T_7EzrgjGUDtXOlrc0Cev9mr99UCctm_19X87o' },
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
            source={require('../../../../assets/images/OtherIcons/right-arrow.png')}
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
