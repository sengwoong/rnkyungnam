import React, {ReactNode} from 'react';
import {View, Text, StyleSheet} from 'react-native';

type Props = {
  title: string;
  children: ReactNode;
};

export function CardModal({title, children}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.topLine} />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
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
    shadowOffset: {width: 0, height: 4},
    elevation: 6,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
    textAlign: 'left',
  },
  topLine: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#003A56',
    marginHorizontal: -16,
    marginBottom: 12,
  },
});


