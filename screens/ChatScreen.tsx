import ChatItem from '@/components/ChatItem';
import FloatingActionButton from '@/components/FloatingActionButton';
import Header from '@/components/Header';
import TabNavigation, { TabType } from '@/components/TabNavigation';
import React, { useState } from 'react';
import { Alert, FlatList, ImageSourcePropType, StyleSheet, View } from 'react-native';

interface Chat {
  id: string;
  name: string;
  message: string;
  time: string;
  avatar: ImageSourcePropType;
  unread: number;
  showTick?: boolean;
}

const avatars = [
  require('../assets/avatars/avatar1.png'),
  require('../assets/avatars/avatar2.png'),
  require('../assets/avatars/avatar3.png'),
  require('../assets/avatars/avatar4.png'),
  require('../assets/avatars/avatar5.png'),
  require('../assets/avatars/avatar6.png'),
  require('../assets/avatars/avatar7.png'),
  require('../assets/avatars/avatar8.png'),
];

const ChatScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('Chat');

  const chats: Chat[] = [
    { id: '1', name: 'Faza Dzikrulloh', message: 'Typing...', time: '14:30', avatar: avatars[0], unread: 0 },
    { id: '2', name: 'Hatypo Studio', message: 'Can you help me to do with new project...', time: '14:30', avatar: avatars[1], unread: 2 },
    { id: '3', name: 'Zhofran A', message: 'I think we should upgrade the social media...', time: '14:00', avatar: avatars[2], unread: 2 },
    { id: '4', name: 'Vito Arvy', message: "Okay adith, I'll tell faza about it 👍", time: '13:40', avatar: avatars[3], unread: 0 },
    { id: '5', name: 'Raul', message: 'Thanks Raul! 🙏✨', time: 'Yesterday', avatar: avatars[4], unread: 0, showTick: true },
    { id: '6', name: 'Farhan Bagas', message: "Great work farhan! 🎉 I'll tell faza about logo...", time: '29/08/22', avatar: avatars[5], unread: 0, showTick: true },
    { id: '7', name: 'Abdull', message: 'Perfect!🔥 I will check it later', time: '28/08/22', avatar: avatars[6], unread: 0, showTick: true },
    { id: '8', name: 'Ibe hatypo', message: 'nicely done bro!👏', time: '29/08/22', avatar: avatars[7], unread: 0, showTick: true },
  ];

  const handleChatPress = (chatName: string) => Alert.alert('Chat', `Opening chat with ${chatName}`);
  const handleSearchPress = () => Alert.alert('Search', 'Search');
  const handleMenuPress = () => Alert.alert('Menu', 'Menu');
  const handleFABPress = () => Alert.alert('New Chat', 'Start a new conversation');

  const renderChatItem = ({ item }: { item: Chat }) => (
    <ChatItem {...item} onPress={() => handleChatPress(item.name)} />
  );

  return (
    <View style={styles.container}>
      <Header onSearchPress={handleSearchPress} onMenuPress={handleMenuPress} />
      <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
      <FlatList
        data={chats}
        renderItem={renderChatItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
      />
      <FloatingActionButton onPress={handleFABPress} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  listContent: { flexGrow: 1 },
});

export default ChatScreen;