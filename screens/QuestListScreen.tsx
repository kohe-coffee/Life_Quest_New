
import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { FAB, Text } from 'react-native-paper';
import { StackNavigationProp } from '@react-navigation/stack';
import { useAppContext } from '../context/AppContext';
import QuestCard from '../components/QuestCard';
import { HomeStackParamList } from '../types';

type QuestListScreenNavigationProp = StackNavigationProp<HomeStackParamList, 'QuestList'>;

interface Props {
  navigation: QuestListScreenNavigationProp;
}

const QuestListScreen = ({ navigation }: Props) => {
  const { quests } = useAppContext();

  return (
    <View style={styles.container}>
      {quests.length === 0 ? (
        <View style={styles.emptyContainer}>
            <Text variant='headlineSmall'>まだクエストがありません</Text>
            <Text variant='bodyMedium'>下の「+」ボタンから新しいクエストを追加しよう！</Text>
        </View>
      ) : (
        <FlatList
            data={quests}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
            <QuestCard
                quest={item}
                onPress={() => navigation.navigate('QuestDetail', { questId: item.id })}
            />
            )}
            contentContainerStyle={styles.list}
        />
      )}
      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => console.log('新しいクエストを作成')} // TODO: クエスト作成画面へ遷移
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
      paddingVertical: 8,
  },
  emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 20,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
  },
});

export default QuestListScreen;
