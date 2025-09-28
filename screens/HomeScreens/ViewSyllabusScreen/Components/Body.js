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

const INDENT_SIZE = 10;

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
          <Text
            style={[
              styles.subheading,
              (subtopic.title === 'Topics' || subtopic.title === 'Objectives') && { fontWeight: 'bold' }
            ]}>
            {subtopic.title}:
          </Text>
          {renderItems(subtopic.items, 1, `${item.topic}-${i}`)}
        </View>
      ))}
    </View>
  </View>
);

const Body = ({ Subject }) => {
  let syllabusData;

  if (Subject === 'Chemistry') {
    syllabusData = chemistrySyllabus.chemistrySyllabus;
  } else if (Subject === 'Physics') {
    syllabusData = physicsSyllabus.physicsSyllabus;
  } else if (Subject === 'Biology') {
    syllabusData = biologySyllabus.biologySyllabus;
  } else if (Subject === 'English') {
    syllabusData = englishSyllabus.englishSyllabus;
  } else if (Subject === 'Mathematics') {
    syllabusData = mathematicsSyllabus.mathematicsSyllabus;
  } else if (Subject === 'Economics') {
    syllabusData = economicsSyllabus.economicsSyllabus;
  } else if (Subject === 'Government') {
    syllabusData = governmentSyllabus.governmentSyllabus;
  } else if (Subject === 'Accounting') {
    syllabusData = accountSyllabus.accountSyllabus;
  } else if (Subject === 'Commerce') {
    syllabusData = commerceSyllabus.commerceSyllabus;
  } else if (Subject === 'Lit in Eng') {
    syllabusData = litinengSyllabus.litinengSyllabus;
  } else if (Subject === 'Geography') {
    syllabusData = geographySyllabus.geographySyllabus;
  } else if (Subject === 'Agric Science') {
    syllabusData = agriculturalScienceSyllabus.agriculturalScienceSyllabus;
  } else if (Subject === 'CRS') {
    syllabusData = crsSyllabus.crsSyllabus;
  } else if (Subject === 'IRS') {
    syllabusData = irsSyllabus.irsSyllabus;
  } else {
    syllabusData = [];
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
    fontSize: 15,
    fontFamily: Fonts.flashcards,
    color: Colors.fontprimary,
    marginBottom: 4,
    fontWeight: 'bold',
  },
  subheading: {
    fontFamily: Fonts.flashcards,
    color: Colors.fontprimary,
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
