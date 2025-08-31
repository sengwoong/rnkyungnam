import React, {useRef, useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Dimensions,
  Image,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {RNCamera} from 'react-native-camera';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../navigation/types';
import {initPoseDetector, analyzeArmStretch} from '../utils/poseDetection';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'ArmStretch'>;
};

export function ArmStretchScreen({navigation}: Props) {
  const cameraRef = useRef<RNCamera>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [isFrontView, setIsFrontView] = useState(true);
  const [detector, setDetector] = useState<any>(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const streamTimerRef = useRef<any>(null);

  useEffect(() => {
    initPoseDetector().then(setDetector);
  }, []);

  const analyzePose = async (imageData: string) => {
    if (!detector) return;

    try {
      // @ts-ignore: Use global Image in emulator/web fallback
      const image = new (global as any).Image();
      // @ts-ignore
      image.src = `data:image/jpeg;base64,${imageData}`;
      // @ts-ignore
      await image.decode?.();
      
      const poses = await detector.estimatePoses(image, {
        flipHorizontal: false,
      });

      const analysis = analyzeArmStretch(poses);
      
      console.log('팔 뻗기 분석 결과:', {
        시점: isFrontView ? '정면' : '후면',
        왼팔각도: analysis?.leftArmAngle.toFixed(2),
        오른팔각도: analysis?.rightArmAngle.toFixed(2),
        자세정확도: analysis?.isCorrectPosition ? '정확' : '부정확',
      });

      return analysis;
    } catch (error) {
      console.error('포즈 분석 중 오류:', error);
      return null;
    }
  };

  const sendToMediaPipeline = (base64: string) => {
    console.log('MediaPipeline frame bytes (ArmStretch):', base64.length);
  };

  const startStreaming = () => {
    if (streamTimerRef.current || !cameraRef.current) return;
    setIsStreaming(true);
    streamTimerRef.current = setInterval(async () => {
      try {
        const data = await cameraRef.current?.takePictureAsync({
          quality: 0.3,
          base64: true,
          skipProcessing: true,
        });
        if (data?.base64) {
          sendToMediaPipeline(data.base64);
          await analyzePose(data.base64);
        }
      } catch (e) {
        // noop
      }
    }, 1000);
  };

  const stopStreaming = () => {
    if (streamTimerRef.current) {
      clearInterval(streamTimerRef.current);
      streamTimerRef.current = null;
    }
    setIsStreaming(false);
  };

  useEffect(() => {
    return () => stopStreaming();
  }, []);

  const takePicture = async () => {
    if (cameraRef.current && !isCapturing) {
      setIsCapturing(true);
      try {
        const options = {
          quality: 0.5,
          base64: true,
        };
        const data = await cameraRef.current.takePictureAsync(options);
        
        if (data.base64) {
          const analysis = await analyzePose(data.base64);
          
          if (analysis) {
            Alert.alert(
              '측정 완료',
              `자세 분석:\n왼팔 각도: ${analysis.leftArmAngle.toFixed(2)}°\n오른팔 각도: ${analysis.rightArmAngle.toFixed(2)}°\n자세: ${analysis.isCorrectPosition ? '정확' : '교정 필요'}`
            );
          }
        }
      } catch (error) {
        Alert.alert('오류', '측정 중 문제가 발생했습니다.');
      }
      setIsCapturing(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>팔 뻗기 측정 ({isFrontView ? '정면' : '후면'})</Text>
      </View>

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
      >
        <View style={styles.guideContainer}>
          <Text style={styles.guideText}>
            {isFrontView 
              ? '정면을 보고 양팔을 수평으로 뻗어주세요'
              : '뒤를 보고 양팔을 수평으로 뻗어주세요'}
          </Text>
        </View>
      </RNCamera>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.viewToggleButton}
          onPress={() => (isStreaming ? stopStreaming() : startStreaming())}
        >
          <Text style={styles.buttonText}>
            {isStreaming ? '스트리밍 중지' : '스트리밍 시작'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.viewToggleButton}
          onPress={() => setIsFrontView(!isFrontView)}
        >
          <Text style={styles.buttonText}>
            {isFrontView ? '후면 촬영으로 전환' : '정면 촬영으로 전환'}
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.captureButton}
          onPress={takePicture}
          disabled={isCapturing}
        >
          <Text style={styles.buttonText}>
            {isCapturing ? '측정중...' : '측정하기'}
          </Text>
        </TouchableOpacity>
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
    fontWeight: 'bold',
  },
  camera: {
    flex: 1,
  },
  guideContainer: {
    flex: 1,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
  guideText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
    padding: 16,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 8,
  },
  footer: {
    padding: 16,
    gap: 12,
  },
  viewToggleButton: {
    backgroundColor: '#666',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  captureButton: {
    backgroundColor: '#003B4A',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});