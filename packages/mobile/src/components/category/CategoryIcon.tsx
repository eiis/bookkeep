import React from 'react';
import { View, StyleSheet } from 'react-native';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';
import { ICON_MAP } from '../../utils/constants';
import { colors } from '../../theme';

type IconName = React.ComponentProps<typeof MaterialDesignIcons>['name'];

interface CategoryIconProps {
  icon: string;
  size?: number;
  color?: string;
  backgroundColor?: string;
}

export function CategoryIcon({
  icon,
  size = 24,
  color = colors.white,
  backgroundColor = colors.primary,
}: CategoryIconProps) {
  const iconName = (ICON_MAP[icon] || 'help-circle-outline') as IconName;
  const boxSize = size + 16;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor,
          width: boxSize,
          height: boxSize,
          borderRadius: boxSize * 0.3,
        },
      ]}>
      <MaterialDesignIcons name={iconName} size={size} color={color} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
