import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const ScreenWrapper = ({ children ,style,bg}: { children: React.ReactNode; style?: object; bg?: string }) => {
    const {top} = useSafeAreaInsets();
    const paddingTop = top > 0 ? top+5 : 30;
  return (
    <View style={[style, { backgroundColor: bg, paddingTop,flex: 1 }]}>
      {children}
    </View>
  )
}

export default ScreenWrapper

const styles = StyleSheet.create({})