import React from 'react';
import {Text, StyleSheet, View} from 'react-native';

import {Button} from '../components';

const VideoPlaybackScreen = ({navigation, route}: any) => {
  return (
    <View>
      <Text style={styles.playerPlaceholder}>{route.params.videoURL}</Text>
      <Button buttonText="Back" pressFunction={() => navigation.goBack()} />
    </View>
  );
};

const styles = StyleSheet.create({
  buttonContainer: {
    width: 100,
    position: 'absolute',
    top: 10,
    left: 10,
  },
  playerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playerPlaceholder: {
    color: 'white',
    fontSize: 30,
  },
});

export default VideoPlaybackScreen;
