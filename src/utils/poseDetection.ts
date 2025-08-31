import * as poseDetection from '@tensorflow-models/pose-detection';
import '@tensorflow/tfjs';

// 포즈 감지 모델 초기화
export async function initPoseDetector() {
  const detector = await poseDetection.createDetector(
    poseDetection.SupportedModels.BlazePose,
    {
      runtime: 'tfjs',
      modelType: 'full',
    },
  );
  return detector;
}

// 각도 계산 함수
export function calculateAngle(a: number[], b: number[], c: number[]) {
  const radians = Math.atan2(c[1] - b[1], c[0] - b[0]) -
                 Math.atan2(a[1] - b[1], a[0] - b[0]);
  let angle = Math.abs(radians * 180.0 / Math.PI);
  if (angle > 180.0) {
    angle = 360 - angle;
  }
  return angle;
}

// 팔 뻗기 각도 분석
export function analyzeArmStretch(poses: poseDetection.Pose[]) {
  if (poses.length === 0) return null;

  const pose = poses[0];
  const leftShoulder = pose.keypoints.find(kp => kp.name === 'left_shoulder');
  const leftElbow = pose.keypoints.find(kp => kp.name === 'left_elbow');
  const leftWrist = pose.keypoints.find(kp => kp.name === 'left_wrist');
  const rightShoulder = pose.keypoints.find(kp => kp.name === 'right_shoulder');
  const rightElbow = pose.keypoints.find(kp => kp.name === 'right_elbow');
  const rightWrist = pose.keypoints.find(kp => kp.name === 'right_wrist');

  if (!leftShoulder || !leftElbow || !leftWrist || 
      !rightShoulder || !rightElbow || !rightWrist) {
    return null;
  }

  const leftAngle = calculateAngle(
    [leftShoulder.x, leftShoulder.y],
    [leftElbow.x, leftElbow.y],
    [leftWrist.x, leftWrist.y],
  );

  const rightAngle = calculateAngle(
    [rightShoulder.x, rightShoulder.y],
    [rightElbow.x, rightElbow.y],
    [rightWrist.x, rightWrist.y],
  );

  return {
    leftArmAngle: leftAngle,
    rightArmAngle: rightAngle,
    isCorrectPosition: Math.abs(180 - leftAngle) < 20 && Math.abs(180 - rightAngle) < 20,
  };
}

// 일어나기 동작 분석
export function analyzeStandUp(poses: poseDetection.Pose[]) {
  if (poses.length === 0) return null;

  const pose = poses[0];
  const hip = pose.keypoints.find(kp => kp.name === 'left_hip');
  const knee = pose.keypoints.find(kp => kp.name === 'left_knee');
  const ankle = pose.keypoints.find(kp => kp.name === 'left_ankle');

  if (!hip || !knee || !ankle) {
    return null;
  }

  const kneeAngle = calculateAngle(
    [hip.x, hip.y],
    [knee.x, knee.y],
    [ankle.x, ankle.y],
  );

  return {
    kneeAngle,
    isCorrectPosition: kneeAngle > 160, // 거의 완전히 섰을 때
  };
}

// 발목 각도 분석
export function analyzeAnkle(poses: poseDetection.Pose[]) {
  if (poses.length === 0) return null;

  const pose = poses[0];
  const knee = pose.keypoints.find(kp => kp.name === 'left_knee');
  const ankle = pose.keypoints.find(kp => kp.name === 'left_ankle');
  const foot = pose.keypoints.find(kp => kp.name === 'left_foot_index');

  if (!knee || !ankle || !foot) {
    return null;
  }

  const ankleAngle = calculateAngle(
    [knee.x, knee.y],
    [ankle.x, ankle.y],
    [foot.x, foot.y],
  );

  return {
    ankleAngle,
    isCorrectPosition: ankleAngle > 70 && ankleAngle < 110, // 정상 발목 각도 범위
  };
}

