import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  useWindowDimensions,
  Image,
  Text,
  TouchableOpacity,
} from 'react-native';
import RenderHTML, {
  HTMLElementModel,
} from 'react-native-render-html';
import Tts from 'react-native-tts';

// Assuming you have these speaker icons in your project assets
const speakerIcon = require('../../images/speech-icon.png');
const muteIcon = require('../../images/speech-icon-2.png');

const Body = () => {
  const { width } = useWindowDimensions();
  const [isSpeaking, setIsSpeaking] = useState(false);

  const htmlContent = {
    html: `
      <h2>Introduction to Matter</h2>
      <p>Matter is anything that has mass and occupies space. It makes up everything in the universe — from the air we breathe to the food we eat and the objects we touch.</p>
      
      <p>All matter is made up of tiny particles called atoms and molecules, which are in constant motion. The way these particles are arranged and how they move determine the state of the matter.</p>
  
      <h3>States of Matter</h3>
      <p>Matter exists in three main physical states:</p>
  
      <ul>
        <li><strong>Solid:</strong> Solids have a fixed shape and volume. The particles are closely packed and vibrate in place. Examples: wood, stone, iron.</li>
        <li><strong>Liquid:</strong> Liquids have a definite volume but no fixed shape. They take the shape of their container. The particles are less tightly packed and can move around. Examples: water, oil, milk.</li>
        <li><strong>Gas:</strong> Gases have neither a fixed shape nor a fixed volume. They expand to fill their container. The particles are far apart and move freely. Examples: air, oxygen, carbon dioxide.</li>
      </ul>

      <img src="https://iili.io/2nHLjkX.jpg" alt="States of Matter" caption="Figure: The three states of matter - solid, liquid, and gas" />
  
      <h3>Other States</h3>
      <p>In advanced science, other states like <em>plasma</em> and <em>Bose-Einstein condensates</em> are studied, but in basic chemistry, we focus mainly on solids, liquids, and gases.</p>
  
      <h3>Importance of Studying Matter</h3>
      <p>Understanding matter is the foundation of all scientific studies. It helps us explain natural phenomena, develop new materials, and improve technology in everyday life.</p>
    `,
  };

  // Helper: Strip HTML tags to get plain text for TTS
  const plainText = htmlContent.html
    .replace(/<[^>]+>/g, ' ')  // Remove tags
    .replace(/\s+/g, ' ')      // Collapse whitespace
    .trim();

  const speakText = () => {
    if (isSpeaking) {
      Tts.stop();
      setIsSpeaking(false);
    } else {
      Tts.speak(plainText);
      setIsSpeaking(true);
    }
  };

  // When TTS finishes, update state
  Tts.addEventListener('tts-finish', () => setIsSpeaking(false));
  Tts.addEventListener('tts-cancel', () => setIsSpeaking(false));

  const tagsStyles = {
    body: {
      color: '#222222',
      fontSize: 16,
      lineHeight: 24,
    },
    h2: {
      color: '#222222',
      fontSize: 22,
      lineHeight: 28,
      marginBottom: 8,
      fontWeight: 'bold',
    },
    h3: {
      color: '#222222',
      fontSize: 18,
      lineHeight: 24,
      marginTop: 12,
      marginBottom: 4,
      fontWeight: 'bold',
    },
    li: {
      marginBottom: 8,
      paddingLeft: 4,
    },
    p: {
      marginBottom: 12,
    },
    strong: {
      fontWeight: 'bold',
      color: '#222222',
    },
  };

  const renderers = {
    h3: ({ TDefaultRenderer, ...props }) => (
      <View style={{ marginTop: 24 }}>
        <View style={styles.divider} />
        <TDefaultRenderer {...props} />
      </View>
    ),
    img: ({ tnode }) => {
      const uri = tnode.attributes.src;
      const caption = tnode.attributes.caption || '';
      return (
        <View style={styles.imageContainer}>
          <Image
            source={{ uri }}
            style={styles.image}
            resizeMode="contain"
          />
          {caption ? (
            <Text style={styles.caption}>{caption}</Text>
          ) : null}
        </View>
      );
    },
  };

  const customHTMLElementModels = {
    img: HTMLElementModel.fromCustomModel({
      tagName: 'img',
      contentModel: 'mixed',
      attributes: {
        src: { type: 'string' },
        alt: { type: 'string' },
        caption: { type: 'string' },
      },
    }),
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity onPress={speakText} style={styles.ttsIcon}>
            <Image
              source={isSpeaking ? muteIcon : speakerIcon}
              style={styles.iconImage}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
        
        <RenderHTML
          contentWidth={width}
          source={htmlContent}
          tagsStyles={tagsStyles}
          renderers={renderers}
          customHTMLElementModels={customHTMLElementModels}
        />
      </ScrollView>
    </View>
  );
};

export default Body;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#ededee',
  },
  divider: {
    height: 1,
    backgroundColor: '#cccccc',
    marginBottom: 12,
  },
  imageContainer: {
    marginVertical: 12,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 16,
  },
  caption: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    marginTop: 8,
    fontStyle: 'italic',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  ttsIcon: {
    paddingVertical: 8,
  },
  iconImage: {
    width: 28,
    height: 28,
    tintColor: '#2a9d8f',
  },
});