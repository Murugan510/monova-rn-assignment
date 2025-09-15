import React from 'react';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Feather from '@expo/vector-icons/Feather';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

type Lib = 'mci' | 'feather' | 'ion' | 'mi';

type Props = {
  name: string;
  size?: number;
  color?: string;
  type?: Lib;
  style?: any;
};

export default function Icon({ name, size = 20, color = '#3a3a3a', type = 'mci', style }: Props) {
  const Comp = type === 'feather' ? Feather : type === 'ion' ? Ionicons : type === 'mi' ? MaterialIcons : MaterialCommunityIcons;
  // eslint-disable-next-line react/jsx-props-no-spreading
  return <Comp name={name as any} size={size} color={color} style={style} />;
}

