import React, { useState, useEffect } from 'react';
import { Text, View, StyleSheet, Pressable, Button, ScrollView, Image } from 'react-native';

const App = () => {

  const [number, setNumber] = useState(1);

  const changenumber = () => {
    if (number < 3) {
      setNumber(number + 1);
    } else {
      setNumber(1);
    }
  };

  return (
//
    <View>
 
  <Pressable onPress={() => changenumber()}>
       
        <Text
     
          style={
              // Argument -- Inside of a Style Tag
            number === 1
              ? styles.paragraph
              : number === 2
              ? styles.paragraphred
              : styles.paragraphgreen
          }>
        This is my first interest. this is {number}
        </Text>
      </Pressable>

 <ScrollView>
 {number === 1 ? <View style={styles.container}>
      <Text style={styles.paragraph}>
        This is Graphic Design
      </Text>
    </View> : number === 2 ? <View style={styles.container4}>
      <Text style={styles.paragraph}>
        This is Anime
      </Text>
    </View> : <View style={styles.container7}>
      <Text style={styles.paragraph}>
        This is Embroidery
      </Text>
    </View>}
     {number === 1 ? <View style={styles.container2}>
        <Image
          source={{ uri: 'https://blog-frontend.envato.com/cdn-cgi/image/width=1200,quality=75,format=auto,fit=crop,height=630/uploads/sites/2/2022/05/graphic-design-tools.png' }}
          style={{ width: 300, height: 300 }}
        />
    </View> : number === 2 ? <View style={styles.container5}>
        <Image
          source={{ uri: 'https://www.lingualift.com/wp-content/uploads/2020/03/anime.png' }}
          style={{ width: 300, height: 300 }}
        />
    </View> : <View style={styles.container8}>
        <Image
          source={{ uri: 'https://a.storyblok.com/f/165154/1280x720/c9045c00ec/hero-image_1280x720.jpg/m/' }}
          style={{ width: 300, height: 300 }}
        />
    </View>}
         {number === 1 ? <View style={styles.container3}>
      <Text style={styles.paragraph}>
        I want to be a Graphic Designer
      </Text>
    </View> : number === 2 ? <View style={styles.container6}>
      <Text style={styles.paragraph}>
        I love Anime
      </Text>
    </View> : <View style={styles.container9}>
      <Text style={styles.paragraph}>
        I like to Embroider
      </Text>
    </View>}
    </ScrollView>
    </View>
  );
};

// Output (like HTML) ends here

//need to export the Component.
export default App;

//Styling -- Like CSS starts here.
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 8,
    backgroundColor: '#F0958B'
  },
  container2: {
    flex: 1,
    justifyContent: 'center',
    padding: 8,
    alignItems: 'center',
    backgroundColor: '#EC9491'
  },
  container3: {
    flex: 1,
    justifyContent: 'center',
    padding: 8,
    alignItems: 'center',
    backgroundColor: '#E89396'
  },
  container4: {
    flex: 1,
    justifyContent: 'center',
    padding: 8,
    backgroundColor: '#60C1FD'
  },
  container5: {
    flex: 1,
    justifyContent: 'center',
    padding: 8,
    alignItems: 'center',
    backgroundColor: '#8AD7DE'
  },
  container6: {
    flex: 1,
    justifyContent: 'center',
    padding: 8,
    alignItems: 'center',
    backgroundColor: '#95E5C4'
  },
  container7: {
    flex: 1,
    justifyContent: 'center',
    padding: 8,
    backgroundColor: '#B8B994'
  },
  container8: {
    flex: 1,
    justifyContent: 'center',
    padding: 8,
    alignItems: 'center',
    backgroundColor: '#A5B35D'
  },
  container9: {
    flex: 1,
    justifyContent: 'center',
    padding: 8,
    alignItems: 'center',
    backgroundColor: '#637741'
  },

  paragraph: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  paragraphred: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'red',
  },
  paragraphgreen: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'green',
  },

  paragraph2: {
    margin: 14,
    fontSize: 58,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#ffffffff',
  },
});