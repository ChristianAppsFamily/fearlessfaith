import React, { forwardRef } from 'react';
import {
  Platform,
  StyleSheet,
  TextInput,
  View,
  type TextInputProps,
} from 'react-native';

const PARCHMENT = {
  bg: '#F6EBD4',
  border: '#D4C4A0',
  line: 'rgba(139, 119, 80, 0.22)',
  shadow: 'rgba(101, 84, 52, 0.18)',
};

const LINE_HEIGHT = 28;
const LINE_COUNT = 14;
const PADDING_TOP = 18;
const PADDING_H = 16;
const parchmentHeight = PADDING_TOP + LINE_COUNT * LINE_HEIGHT + 12;

type ParchmentTextInputProps = TextInputProps;

const ParchmentTextInput = forwardRef<TextInput, ParchmentTextInputProps>(
  function ParchmentTextInput({ style, ...props }, ref) {
    return (
      <View style={styles.wrapper}>
        <View style={styles.parchment} pointerEvents="none">
          {Array.from({ length: LINE_COUNT }).map((_, index) => (
            <View key={index} style={styles.rule} />
          ))}
        </View>
        <TextInput
          {...props}
          ref={ref}
          multiline
          scrollEnabled={false}
          style={[styles.input, style]}
          textAlignVertical="top"
        />
      </View>
    );
  },
);

export default ParchmentTextInput;

const styles = StyleSheet.create({
  wrapper: {
    position: 'relative',
    minHeight: parchmentHeight,
    marginBottom: 16,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: PARCHMENT.border,
    backgroundColor: PARCHMENT.bg,
    shadowColor: PARCHMENT.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
  },
  parchment: {
    ...StyleSheet.absoluteFillObject,
    paddingTop: PADDING_TOP,
    paddingHorizontal: PADDING_H,
  },
  rule: {
    height: LINE_HEIGHT,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: PARCHMENT.line,
  },
  input: {
    minHeight: parchmentHeight,
    paddingTop: PADDING_TOP,
    paddingHorizontal: PADDING_H,
    paddingBottom: 12,
    fontSize: 16,
    lineHeight: LINE_HEIGHT,
    color: '#3D3428',
    backgroundColor: 'transparent',
    fontFamily: Platform.select({
      ios: 'Georgia',
      android: 'serif',
      default: undefined,
    }),
  },
});
