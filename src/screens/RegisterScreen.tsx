import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {useWindowDimensions} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {CardModal} from '../components/CardModal';
import {InputField} from '../components/InputField';
import {PrimaryButton} from '../components/PrimaryButton';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../navigation/types';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Register'>;
};

export function RegisterScreen({navigation}: Props) {
  const {height: screenHeight} = useWindowDimensions();
  const footerHeight = Math.round(screenHeight * 0.3);
  return (
    <SafeAreaView style={[styles.container, {paddingBottom: footerHeight + 16}]} edges={['top']}>
      <View style={styles.contentTop}>
        <View style={styles.fullWidthDivider} />
        <CardModal title="회원가입">
          <InputField placeholder="아이디" placeholderTextColor="#666" />
          <InputField placeholder="비밀번호" placeholderTextColor="#666" secureTextEntry />
          <InputField placeholder="비밀번호 확인" placeholderTextColor="#666" secureTextEntry />
          <PrimaryButton title="회원가입" onPress={() => navigation.navigate('Login')} />
        </CardModal>
      </View>

      <View style={styles.linkRow}>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.linkText}>로그인으로 가기</Text>
        </TouchableOpacity>
      </View>

      <View style={[styles.footer, {height: footerHeight}]}> 
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.registerText}>Register </Text>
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
  contentTop: {
    paddingTop: 8,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
    textAlign: 'left',
  },
  fullWidthDivider: {
    display: 'flex',
    zIndex: 1000,
    height: 4,
    backgroundColor: '#003A56',
    alignSelf: 'stretch',
    top: 50,
  },
  modalCard: {
    width: '92%',
    height: 340,
    marginTop: -6,
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E6EEF1',
    borderRadius: 20,
    shadowColor: '#000000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  modalTopLine: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#003A56',
    marginHorizontal: -16,
    marginBottom: 12,
  },
  input: {
    borderWidth: 0.5,
    borderColor: '#000',
    height: 48,
    paddingHorizontal: 12,
    marginBottom: 12,
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  primaryButton: {
    backgroundColor: '#003A56',
    height: 48,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  linkRow: {
    paddingHorizontal: 16,
    marginTop: 8,
    alignItems: 'flex-end',
  },
  linkText: {
    color: '#0A333D',
    fontSize: 14,
    textDecorationLine: 'underline',
  },
  footer: {
    backgroundColor: '#003A56',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
  },
  registerText: {
    color: '#fff',
    fontSize: 48,
    letterSpacing: 0.5,
  },
});
