import React from 'react';
import { StyleSheet, Text, View, FlatList } from 'react-native';
import chemistrySyllabus from '../../data/UTMESyllabus/chemistrySyllabus';
import physicsSyllabus from '../../data/UTMESyllabus/physicsSyllabus';
import biologySyllabus from '../../data/UTMESyllabus/biologySyllabus';
import englishSyllabus from '../../data/UTMESyllabus/englishSyllabus';
import mathematicsSyllabus from '../../data/UTMESyllabus/mathematicsSyllabus';
import economicsSyllabus from '../../data/UTMESyllabus/economicsSyllabus';
import governmentSyllabus from '../../data/UTMESyllabus/governmentSyllabus';
import accountSyllabus from '../../data/UTMESyllabus/accountSyllabus';
import commerceSyllabus from '../../data/UTMESyllabus/commerceSyllabus';
import litinengSyllabus from '../../data/UTMESyllabus/litinengSyllabus';
import geographySyllabus from '../../data/UTMESyllabus/geographySyllabus';
import agriculturalScienceSyllabus from '../../data/UTMESyllabus/agriculturalScienceSyllabus';
import irsSyllabus from '../../data/UTMESyllabus/irsSyllabus';
import crsSyllabus from '../../data/UTMESyllabus/crsSyllabus';
import Colors from '../../themes/colors';
import Fonts from '../../themes/font';

const INDENT_SIZE = 12;

const renderItems = (items, level = 0, parentKey = '') => {
  return items.map((item, index) => {
    const key = `${parentKey}-${level}-${index}`;
    if (typeof item === 'string') {
      return (
        <Text key={key} style={[styles.bullet, { marginLeft: level * INDENT_SIZE }]}>
          • {item}
        </Text>
      );
    } else if (typeof item === 'object' && item.title) {
      return (
        <View key={key} style={{ marginLeft: level * INDENT_SIZE }}>
          <Text style={styles.subheading}>{item.title}</Text>
          {item.items && item.items.length > 0 && renderItems(item.items, level + 1, key)}
        </View>
      );
    }
    return null;
  });
};

const renderItem = ({ item, index }, syllabusLength) => (
  <View style={styles.itemContainer}>
    <View style={styles.timeline}>
      <View style={styles.circle}>
        <Text style={styles.circleText}>{index + 1}</Text>
      </View>
      {index !== syllabusLength - 1 && <View style={styles.line} />}
    </View>

    <View style={styles.card}>
      <Text style={styles.topic}>{item.topic}</Text>
      {item.subtopics.map((subtopic, i) => (
        <View key={`${item.topic}-${i}`} style={{ marginTop: i === 0 ? 0 : 10 }}>
          <Text style={styles.subheading}>{subtopic.title}:</Text>
          {renderItems(subtopic.items, 1, `${item.topic}-${i}`)}
        </View>
      ))}
    </View>
  </View>
);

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

const Body = ({ Subject }) => {
  let syllabusData;
  let recommendedTexts = [];

  if (Subject === 'Chemistry') {
    syllabusData = chemistrySyllabus.chemistrySyllabus;
    recommendedTexts = chemistrySyllabus.recommendedTexts || [];
  } else if (Subject === 'Physics') {
    syllabusData = physicsSyllabus.physicsSyllabus;
    recommendedTexts = physicsSyllabus.recommendedTexts || [];
  } else if (Subject === 'Biology') {
    syllabusData = biologySyllabus.biologySyllabus;
    recommendedTexts = biologySyllabus.recommendedTexts || [];
  } else if (Subject === 'English') {
    syllabusData = englishSyllabus.englishSyllabus;
    recommendedTexts = englishSyllabus.recommendedTexts || [];
  } else if (Subject === 'Mathematics') {
    syllabusData = mathematicsSyllabus.mathematicsSyllabus;
    recommendedTexts = mathematicsSyllabus.recommendedTexts || [];
  } else if (Subject === 'Economics') {
    syllabusData = economicsSyllabus.economicsSyllabus;
    recommendedTexts = economicsSyllabus.recommendedTexts || [];
  } else if (Subject === 'Government') {
    syllabusData = governmentSyllabus.governmentSyllabus;
    recommendedTexts = governmentSyllabus.recommendedTexts || [];
  } else if (Subject === 'Accounting') {
    syllabusData = accountSyllabus.accountSyllabus;
    recommendedTexts = accountSyllabus.recommendedTexts || [];
  } else if (Subject === 'Commerce') {
    syllabusData = commerceSyllabus.commerceSyllabus;
    recommendedTexts = commerceSyllabus.recommendedTexts || [];
  } else if (Subject === 'Lit in Eng') {
    syllabusData = litinengSyllabus.litinengSyllabus;
    recommendedTexts = litinengSyllabus.recommendedTexts || [];
  } else if (Subject === 'Geography') {
    syllabusData = geographySyllabus.geographySyllabus;
    recommendedTexts = geographySyllabus.recommendedTexts || [];
  } else if (Subject === 'Agric Science') {
    syllabusData = agriculturalScienceSyllabus.agriculturalScienceSyllabus;
    recommendedTexts = agriculturalScienceSyllabus.recommendedTexts || [];
  } else if (Subject === 'CRS') {
    syllabusData = crsSyllabus.crsSyllabus;
    recommendedTexts = crsSyllabus.recommendedTexts || [];
  } else if (Subject === 'IRS') {
    syllabusData = irsSyllabus.irsSyllabus;
    recommendedTexts = irsSyllabus.recommendedTexts || [];
  } else {
    syllabusData = [];
    recommendedTexts = [];
  }

  const isSpecialLayout = ['Biology', 'CRS', 'IRS', 'Mathematics', 'Government', 'Geography', 'Agric Science'].includes(Subject);

  return (
    <FlatList
      data={syllabusData}
      keyExtractor={(item, index) => `${isSpecialLayout ? item.section : item.topic}-${index}`}
      renderItem={({ item, index }) =>
        isSpecialLayout ? (
          <View style={{ marginBottom: 20 }}>
            <Text style={styles.sectionTitle}>{item.section}</Text>
            {item.topics.map((topic, idx) =>
              renderItem({ item: topic, index: idx }, item.topics.length)
            )}
          </View>
        ) : (
          renderItem({ item, index }, syllabusData.length)
        )
      }
      ListFooterComponent={() =>
        recommendedTexts.length > 0 && (
          <View style={{ paddingTop: 10 }}>
            <Text style={styles.sectionTitle}>Recommended Textbooks</Text>
            {recommendedTexts.map((book, index) =>
              renderTextbookItem(book, index, recommendedTexts.length)
            )}
          </View>
        )
      }
      contentContainerStyle={{ paddingBottom: 30 }}
    />
  );
};

export default Body;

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
    fontSize: 16,
    fontFamily: Fonts.primary,
    color: Colors.fontprimary,
    marginBottom: 4,
  },
  subheading: {
    fontFamily: Fonts.primary,
    color: Colors.fontprimary,
  },
  bullet: {
    marginTop: 2,
    fontFamily: Fonts.secondary,
    color: Colors.fontprimary,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: Fonts.primary,
    color: Colors.fontprimary,
    marginHorizontal: 16,
    marginBottom: 8,
    marginTop: 10,
  },
});
