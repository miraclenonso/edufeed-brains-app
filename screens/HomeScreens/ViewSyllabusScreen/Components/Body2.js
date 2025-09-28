import React from 'react';
import { StyleSheet, Text, View, FlatList } from 'react-native';
import chemistrySyllabus from '../../../../data/UTMESyllabus/chemistrySyllabus';
import physicsSyllabus from '../../../../data/UTMESyllabus/physicsSyllabus';
import biologySyllabus from '../../../../data/UTMESyllabus/biologySyllabus';
import englishSyllabus from '../../../../data/UTMESyllabus/englishSyllabus';
import mathematicsSyllabus from '../../../../data/UTMESyllabus/mathematicsSyllabus';
import economicsSyllabus from '../../../../data/UTMESyllabus/economicsSyllabus';
import governmentSyllabus from '../../../../data/UTMESyllabus/governmentSyllabus';
import accountSyllabus from '../../../../data/UTMESyllabus/accountSyllabus';
import commerceSyllabus from '../../../../data/UTMESyllabus/commerceSyllabus';
import litinengSyllabus from '../../../../data/UTMESyllabus/litinengSyllabus';
import geographySyllabus from '../../../../data/UTMESyllabus/geographySyllabus';
import agriculturalScienceSyllabus from '../../../../data/UTMESyllabus/agriculturalScienceSyllabus';
import irsSyllabus from '../../../../data/UTMESyllabus/irsSyllabus';
import crsSyllabus from '../../../../data/UTMESyllabus/crsSyllabus';
import Colors from '../../../../themes/colors';
import Fonts from '../../../../themes/font';

// Renders one textbook item
const renderTextbookItem = (book, index, totalLength) => (
  <View key={`book-${index}`} style={styles.itemContainer}>
    <View style={styles.timeline}>
      <View style={styles.circle}>
        <Text style={styles.circleText}>{index + 1}</Text>
      </View>
      {index !== totalLength - 1 && <View style={styles.line} />}
    </View>

    <View style={styles.card}>
      <Text style={styles.topic}>{book.title}</Text>
      <Text style={styles.bullet}>Author: {book.author}</Text>
      {book.edition ? <Text style={styles.bullet}>Edition: {book.edition}</Text> : null}
      {book.year ? <Text style={styles.bullet}>Year: {book.year}</Text> : null}
      {book.publisher ? <Text style={styles.bullet}>Publisher: {book.publisher}</Text> : null}
      {book.location ? <Text style={styles.bullet}>Location: {book.location}</Text> : null}
    </View>
  </View>
);

const Body2 = ({ Subject }) => {
  let recommendedTexts = [];

  if (Subject === 'Chemistry') {
    recommendedTexts = chemistrySyllabus.recommendedTexts || [];
  } else if (Subject === 'Physics') {
    recommendedTexts = physicsSyllabus.recommendedTexts || [];
  } else if (Subject === 'Biology') {
    recommendedTexts = biologySyllabus.recommendedTexts || [];
  } else if (Subject === 'English') {
    recommendedTexts = englishSyllabus.recommendedTexts || [];
  } else if (Subject === 'Mathematics') {
    recommendedTexts = mathematicsSyllabus.recommendedTexts || [];
  } else if (Subject === 'Economics') {
    recommendedTexts = economicsSyllabus.recommendedTexts || [];
  } else if (Subject === 'Government') {
    recommendedTexts = governmentSyllabus.recommendedTexts || [];
  } else if (Subject === 'Accounting') {
    recommendedTexts = accountSyllabus.recommendedTexts || [];
  } else if (Subject === 'Commerce') {
    recommendedTexts = commerceSyllabus.recommendedTexts || [];
  } else if (Subject === 'Lit in Eng') {
    recommendedTexts = litinengSyllabus.recommendedTexts || [];
  } else if (Subject === 'Geography') {
    recommendedTexts = geographySyllabus.recommendedTexts || [];
  } else if (Subject === 'Agric Science') {
    recommendedTexts = agriculturalScienceSyllabus.recommendedTexts || [];
  } else if (Subject === 'CRS') {
    recommendedTexts = crsSyllabus.recommendedTexts || [];
  } else if (Subject === 'IRS') {
    recommendedTexts = irsSyllabus.recommendedTexts || [];
  } else {
    recommendedTexts = [];
  }

  return (
    <FlatList
      data={recommendedTexts}
      keyExtractor={(item, index) => `book-${index}`}
      renderItem={({ item, index }) => renderTextbookItem(item, index, recommendedTexts.length)}
      ListHeaderComponent={() =>
        recommendedTexts.length > 0 && (
          <Text style={styles.sectionTitle}>Recommended Textbooks</Text>
        )
      }
      contentContainerStyle={{ paddingBottom: 30 }}
    />
  );
};

export default Body2;

const styles = StyleSheet.create({
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginVertical: 15,
    marginHorizontal: 16,
  },
  timeline: {
    width: 40,
    alignItems: 'center',
  },
  circle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.orangespecial,
    justifyContent: 'center',
    alignItems: 'center',
  },
  circleText: {
    color: 'white',
    fontFamily: Fonts.primary,
  },
  line: {
    width: 2,
    flex: 1,
    backgroundColor: Colors.orangespecial,
    marginTop: 4,
  },
  card: {
    flex: 1,
    backgroundColor: Colors.bgsecondary,
    borderRadius: 12,
    padding: 10,
  },
  topic: {
    fontSize: 15,
    fontFamily: Fonts.flashcards,
    color: Colors.fontprimary,
    marginBottom: 4,
    fontWeight: 'bold',
  },
  bullet: {
    marginTop: 2,
    fontFamily: Fonts.flashcards,
    color: Colors.fontprimary,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: Fonts.flashcards,
    color: Colors.fontprimary,
    fontWeight: 'bold',
    marginHorizontal: 16,
    marginBottom: 8,
    marginTop: 10,
  },
});
