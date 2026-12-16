import React, { useEffect, useState } from 'react';
import { AccessibilityInfo, Animated, Platform } from 'react-native';

export default function SoftReveal({ children, style }) {
  const [opacity] = useState(() => new Animated.Value(1));
  useEffect(() => {
    let active = true;
    let animation;
    AccessibilityInfo.isReduceMotionEnabled().then(reduced => {
      if (!active || reduced) return;
      opacity.setValue(0.8);
      animation = Animated.timing(opacity, {
        toValue: 1, duration: 320, useNativeDriver: Platform.OS !== 'web',
      });
      animation.start();
    }).catch(() => {});
    return () => { active = false; animation?.stop(); };
  }, [opacity]);
  return <Animated.View style={[style, { opacity }]}>{children}</Animated.View>;
}
