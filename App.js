import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
        {/* <View style={styles.d1}> 
          <View style={styles.d11}></View>
          <View style={styles.d12}></View>
        </View>

        <View style={styles.d2}>
          <View style={styles.d21}></View>
          <View style={styles.d22}></View>
        </View> */}

        <View style={styles.d1}>
          <View style={styles.d11}></View>
          <View style={styles.d12}></View>
        </View>

        <View style={styles.d2}>
          <View style={styles.d21}></View>
          <View style={styles.d22}></View>
          <View style={styles.d23}></View>
        </View>

        <View style={styles.d3}>
          <View style={styles.d31}></View>
          <View style={styles.d32}></View>
        </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'lightblue',
  },
  d1: {
    flex: 7,
    backgroundColor: 'red',
    flexDirection: "row"
  },
  d11: {
    flex: 1,
    backgroundColor: "white",
  },
  d12: {
    flex: 1,
    backgroundColor: "black",
  },
  d2: {
    flex: 6,
    backgroundColor: 'yellow',
    flexDirection: "row",
  },
  d21: {
    flex: 3,
    backgroundColor: 'red',
  },
  d22: {
    flex: 4,
    backgroundColor: 'blue',
  },
  d23: {
    flex: 3,
    backgroundColor: 'yellow',
  },
  d3: {
    flex: 7,
    backgroundColor: 'blue',
    flexDirection: "row",
  },
  d31: {
    flex: 1,
    backgroundColor: "darkred",
  },
  d32: {
    flex: 1,
    backgroundColor: "lightblue",
  },
  // d1: {
  //   flex: 2,
  //   backgroundColor:"red",
  //   flexDirection: "row",
  //   justifyContent: "space-between",
  //   alignItems: "center",
  // },
  // d2: {
  //   flex: 3,
  //   backgroundColor: "black",
  //   justifyContent: "space-between",
  //   alignItems: "center",
  // },
  // d11 : {
  //   width: 100,
  //   height: 100,
  //   backgroundColor:"yellow",
  // },
  // d12: {
  //   width: 100,
  //   height: 100,
  //   backgroundColor:"yellow",
  // },
  // d21: {
  //   width: 100,
  //   height: 100,
  //   backgroundColor:"white",
  // },
  // d22: {
  //   width: 100,
  //   height: 100,
  //   backgroundColor:"white",
  // }

});
