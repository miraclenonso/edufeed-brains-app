import { StyleSheet, Text, View, Image, Pressable, ScrollView } from 'react-native'
import React, { useState } from 'react'
import Fonts from '../../themes/font'
import Colors from '../../themes/colors'
import { widthPercentageToDP as wp } from 'react-native-responsive-screen'

const Header2 = ({ totalQuestions = 60, onQuestionSelect, open }) => {
  const [selected, setSelected] = useState(1)

  const handleSelect = (num) => {
    setSelected(num)
    onQuestionSelect?.(num)
  }

  const renderQuestionIndicators = () => {
    const circles = []
    for (let i = 1; i <= totalQuestions; i++) {
      const isActive = selected === i
      circles.push(
        <Pressable
          key={i}
          onPress={() => handleSelect(i)}
          style={[
            styles.circle,
            { backgroundColor: isActive ? Colors.orangespecial : '#E0E0E0' },
          ]}
        >
          <Text
            style={[
              styles.circleText,
              { color: isActive ? '#fff' : '#000' },
            ]}
          >
            {i}
          </Text>
        </Pressable>
      )
    }
    return circles
  }

  return (
    <View style={styles.main}>
      {/* Question Circles Scrollable */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.subMainOne}>
        {renderQuestionIndicators()}
      </ScrollView>

      {/* Calculator Icon */}
      <Pressable onPress={open} style={styles.subMainTwo}>
        <Image style={styles.iconUI} source={require("../../images/calculator.png")} />
      </Pressable>
    </View>
  )
}

export default Header2

const styles = StyleSheet.create({
  main: {
    marginTop: wp("5%"),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: wp("2%"),
  },
  subMainOne: {
    flexDirection: 'row',
    flex: 1,
  },
  subMainTwo: {
    marginLeft: wp("3%"),
  },
  iconUI: {
    width: wp("7%"),
    height: wp("7%"),
    tintColor: Colors.fontprimary,
    resizeMode: 'cover',
  },
  circle: {
    width: wp("9%"),
    height: wp("9%"),
    borderRadius: wp("8%"),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp("3.2%"),
  },
  circleText: {
    fontSize: wp("4.5%"),
    fontFamily: Fonts.secondary,
  },
})
