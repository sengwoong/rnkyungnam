import React, {useRef, useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {RNCamera} from 'react-native-camera';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../navigation/types';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Upload'>;
};

export function UploadScreen({navigation}: Props) {
  const cameraRef = useRef<RNCamera>(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const timerRef = useRef<any>(null);

  const sendToMediaPipeline = (base64: string) => {
    console.log('MediaPipeline frame bytes (Upload):', base64.length);
  };

  const startStreaming = () => {
    if (timerRef.current || !cameraRef.current) return;
    setIsStreaming(true);
    timerRef.current = setInterval(async () => {
      try {
        const data = await cameraRef.current?.takePictureAsync({
          quality: 0.3,
          base64: true,
          skipProcessing: true,
        });
        if (data?.base64) sendToMediaPipeline(data.base64);
      } catch (e) {}
    }, 1000);
  };

  const stopStreaming = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsStreaming(false);
  };

  useEffect(() => {
    return () => stopStreaming();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>발 뜨기</Text>
      </View>

      <View style={styles.content}>
        <RNCamera
          ref={cameraRef}
          style={styles.camera}
          type={RNCamera.Constants.Type.back}
          flashMode={RNCamera.Constants.FlashMode.off}
          androidCameraPermissionOptions={{
            title: '카메라 권한',
            message: '카메라 사용을 위해 권한이 필요합니다.',
            buttonPositive: '확인',
            buttonNegative: '취소',
          }}
        />

        <View style={styles.footer}>
          <TouchableOpacity style={styles.checkbox} onPress={() => (isStreaming ? stopStreaming() : startStreaming())}>
            <Text style={styles.checkboxText}>{isStreaming ? '스트리밍 중지' : '스트리밍 시작'}</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.submitButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.submitButtonText}>닫기</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerText: {
    fontSize: 16,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  imageContainer: {
    flex: 1,
    marginBottom: 16,
  },
  camera: {
    flex: 1,
    borderRadius: 8,
    overflow: 'hidden',
  },
  uploadArea: {
    flex: 1,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#ccc',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  uploadText: {
    fontSize: 14,
    color: '#666',
  },
  footer: {
    gap: 16,
  },
  checkbox: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkboxText: {
    marginLeft: 8,
    fontSize: 14,
  },
  submitButton: {
    backgroundColor: '#003B4A',
    padding: 16,
    borderRadius: 4,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
  },
});
