import React from 'react';
import { Image, ImageSourcePropType, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface ChatItemProps {
  id?: string;
  name: string;
  message: string;
  time: string;
  avatar: ImageSourcePropType;
  unread: number;
  onPress?: () => void;
  showTick?: boolean;
}

const AVATAR_SIZE = 56;
const tickIcon = require('../assets/images/ticks.png');

const ChatItem: React.FC<ChatItemProps> = ({ name, message, time, avatar, unread, onPress, showTick }) => {
  return (
    <TouchableOpacity style={styles.chatItem} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.avatarWrap}>
        <Image source={avatar} style={styles.avatar} resizeMode="cover" />
      </View>

      <View style={styles.chatContent}>
        <Text style={styles.chatName}>{name}</Text>
        <Text style={styles.chatMessage} numberOfLines={1}>
          {message}
        </Text>
      </View>

      <View style={styles.chatRight}>
        <Text style={styles.chatTime}>{time}</Text>
        {showTick ? (
          <Image source={tickIcon} style={styles.tickIcon} resizeMode="contain" />
        ) : unread > 0 ? (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{unread}</Text>
          </View>
        ) : null}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  chatItem: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#f6f4f3',
    backgroundColor: '#fff',
  },
  avatarWrap: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    overflow: 'hidden',
    marginRight: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 2,
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  chatContent: {
    flex: 1,
  },
  chatName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#222',
  },
  chatMessage: {
    fontSize: 13,
    color: '#888',
    marginTop: 4,
  },
  chatRight: {
    alignItems: 'flex-end',
  },
  chatTime: {
    fontSize: 12,
    color: '#999',
  },
  tickIcon: {
    width: 16,
    height: 16,
    marginTop: 6,
    tintColor: '#FF6B35',
  },
  badge: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#FF6B35',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
    marginTop: 6,
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
});

export default ChatItem;