import React from 'react';
import {TextInput, StyleSheet, TextInputProps} from 'react-native';

export function InputField(props: TextInputProps) {
  return <TextInput {...props} style={[styles.input, props.style]} />;
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 0.5,
    borderColor: '#000',
    height: 48,
    paddingHorizontal: 12,
    marginBottom: 12,
    borderRadius: 8,
    backgroundColor: '#fff',
  },
});


