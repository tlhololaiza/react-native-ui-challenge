import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface HeaderProps {
  onSearchPress?: () => void;
  onMenuPress?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onSearchPress, onMenuPress }) => {
  return (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>HALODEK</Text>
      <View style={styles.headerIcons}>
        <TouchableOpacity onPress={onSearchPress}>
          <Ionicons name="search" size={24} color="#333" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuIcon} onPress={onMenuPress}>
          <MaterialCommunityIcons name="dots-vertical" size={24} color="#333" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    marginTop: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FF6B35',
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuIcon: {
    marginLeft: 15,
  },
});

export default Header;