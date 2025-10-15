import React, { useRef, useState } from 'react';
import { View, TouchableOpacity, StyleSheet, Text, TextInput } from 'react-native';
import { ApiVideoLiveStreamView } from '@api.video/react-native-livestream';

export default function StreamingScreen() {
  const ref = useRef(null);
  const [streaming, setStreaming] = useState(false);
  const [camera, setCamera] = useState('back');
  const [streamKey, setStreamKey] = useState('');

  function toggleCamera() {
    setCamera(camera === 'back' ? 'front' : 'back');
  }

  function handleStreaming() {
    if (streaming) {
      ref.current?.stopStreaming();
      setStreaming(false);
    } else {
      if (streamKey) {
        ref.current?.startStreaming(streamKey);
        setStreaming(true);
      } else {
        alert('Please enter a stream key.');
      }
    }
  }

  return (
    <View style={styles.container}>
      <ApiVideoLiveStreamView
        style={styles.camera}
        ref={ref}
        camera={camera}
        enablePinchedZoom={true}
        video={{
          fps: 30,
          resolution: '720p',
          bitrate: 2 * 1024 * 1024, // 2 Mbps
          gopDuration: 1,
        }}
        audio={{
          bitrate: 128000,
          sampleRate: 44100,
          isStereo: true,
        }}
        isMuted={false}
        onConnectionSuccess={() => {
          console.log('Connection success');
        }}
        onConnectionFailed={(e) => {
          console.log('Connection failed', e);
          setStreaming(false);
        }}
        onDisconnect={() => {
          console.log('Disconnected');
          setStreaming(false);
        }}
      />
      <View style={styles.controlsContainer}>
        <TextInput
          style={styles.input}
          placeholder="Enter Stream Key"
          placeholderTextColor="#999"
          onChangeText={setStreamKey}
          value={streamKey}
        />
        <TouchableOpacity style={styles.button} onPress={toggleCamera}>
          <Text style={styles.text}>Flip Camera</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, streaming ? styles.streamingButton : {}]}
          onPress={handleStreaming}
        >
          <Text style={styles.text}>{streaming ? 'Stop Stream' : 'Start Stream'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'black',
  },
  camera: {
    flex: 1,
  },
  controlsContainer: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    flexDirection: 'column',
    alignItems: 'center',
    gap: 20,
  },
  input: {
    width: '80%',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 10,
    textAlign: 'center',
    color: 'black',
  },
  button: {
    backgroundColor: 'white',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 30,
  },
  streamingButton: {
    backgroundColor: 'red',
  },
  text: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'black',
  },
});
