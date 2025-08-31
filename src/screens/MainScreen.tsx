import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image, ScrollView} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../navigation/types';
import {CardModal} from '../components/CardModal';
import {PrimaryButton} from '../components/PrimaryButton';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Main'>;
};

export function MainScreen({navigation}: Props) {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.heroWrap}>
          <View style={styles.fullWidthDivider} />
          <CardModal title="지금당장 확인하세요">
            <View style={styles.heroImageWrap}>
              <Image source={require('../assets/foot.png')} style={styles.heroImage} resizeMode="contain" />
            </View>
            <PrimaryButton title="간단하게 낙상 위험 확인하기" onPress={() => navigation.navigate('Upload')} />
          </CardModal>
        </View>

        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeader}>최근 낙상 기록</Text>
          <TouchableOpacity>
            <Text style={styles.moreLink}>더보기</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.listWrap}>
          {MOCK_RECORDS.map((r) => (
            <View key={r.id} style={styles.recordCard}>
              <View style={styles.recordTopRow}>
                <Text style={styles.recordDate}>{r.date}</Text>
                <Text style={styles.recordId}>{r.idText}</Text>
              </View>
              <Text style={styles.recordTitle}>{r.title}</Text>
              <View style={styles.recordBottomRow}>
                <Text style={styles.recordLink}>{r.linkText}</Text>
                <View style={[styles.dot, {backgroundColor: r.dotColor || '#E45745'}]} />
              </View>
            </View>
          ))}
        </View>

       
      </ScrollView>
    </SafeAreaView>
  );
}

const MOCK_RECORDS = [
  {
    id: '1',
    idText: 'id:151',
    date: '2025-08-28 FRT (기능적 팔 뻗기 검사)',
    title: '낙상위험 감지 안전을 취해주세요',
    linkText: '경남대병원 앞로 바로가기',
    dotColor: '#E45745',
  },
  {
    id: '2',
    idText: 'id:129',
    date: '2025-08-28 FRT (기능적 팔 뻗기 검사)',
    title: '한번더 첫번째 검사',
    linkText: '경남대병원 앞 로비 바로가기',
    dotColor: '#E6B645',
  },
  {
    id: '3',
    idText: 'id:122',
    date: '2025-08-28 FRT (기능적 팔 뻗기 검사)',
    title: '박민철 친구 검사',
    linkText: '경남대병원 9층 로비 내부가기',
    dotColor: '#E45745',
  },
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    paddingBottom: 24,
  },
  heroWrap: {
    alignItems: 'center',
    paddingTop: 8,
  },
  fullWidthDivider: {
    display: 'flex',
    zIndex: 1000,
    height: 4,
    backgroundColor: '#003A56',
    alignSelf: 'stretch',
    top: 50,
  },
  heroImageWrap: {
    alignItems: 'center',
    marginBottom: 12,
  },
  heroImage: {
    width: '100%',
    height: 160,
  },
  imagePlaceholder: {
    width: '100%',
    height: 160,
    borderRadius: 12,
    backgroundColor: '#EAF2F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  imagePlaceholderText: {
    color: '#667',
  },
  sectionHeaderRow: {
    marginTop: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionHeader: {
    fontSize: 14,
    color: '#111',
  },
  moreLink: {
    fontSize: 12,
    color: '#003A56',
  },
  sectionUnderline: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#003A56',
    marginTop: 6,
    marginHorizontal: 16,
  },
  listWrap: {
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
  recordCard: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E6EEF1',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: {width: 0, height: 2},
    elevation: 2,
    marginBottom: 12,
  },
  recordTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  recordDate: {
    color: '#777',
    fontSize: 11,
  },
  recordId: {
    color: '#777',
    fontSize: 11,
  },
  recordTitle: {
    fontSize: 16,
    marginBottom: 8,
    fontWeight: '600',
  },
  recordBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  recordLink: {
    color: '#666',
    fontSize: 12,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E45745',
  },
  actionsWrap: {
    padding: 16,
    gap: 12,
  },
  actionButton: {
    backgroundColor: '#003A56',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  actionText: {
    color: '#fff',
    fontSize: 16,
  },
});