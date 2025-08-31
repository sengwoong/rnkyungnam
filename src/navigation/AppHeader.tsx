import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

type Props = {
  title: string;
  onMenuPress?: () => void;
};

export function AppHeader({title, onMenuPress}: Props) {
  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <View style={styles.container}>
        <TouchableOpacity onPress={onMenuPress} style={styles.menuButton}>
          <View style={styles.menuLine} />
          <View style={styles.menuLine} />
          <View style={styles.menuLine} />
        </TouchableOpacity>
        <Text style={styles.title}>{title}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#FFFFFF',
  },
  container: {
    height: 48,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E6EEF1',
  },
  menuButton: {
    width: 28,
    height: 24,
    justifyContent: 'space-between',
    paddingVertical: 2,
  },
  menuLine: {
    height: 2,
    backgroundColor: '#111',
  },
  title: {
    flex: 1,
    textAlign: 'right',
    fontSize: 16,
    color: '#0A333D',
    fontWeight: '600',
  },
});


