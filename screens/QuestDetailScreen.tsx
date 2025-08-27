
import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { Text, ProgressBar, Button, useTheme } from 'react-native-paper';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { useAppContext } from '../context/AppContext';
import TaskItem from '../components/TaskItem';
import { HomeStackParamList, RootStackParamList } from '../types';
import { CompositeNavigationProp } from '@react-navigation/native';

// ナビゲーションの型を結合
type QuestDetailScreenNavigationProp = CompositeNavigationProp<
  StackNavigationProp<HomeStackParamList, 'QuestDetail'>,
  StackNavigationProp<RootStackParamList>
>;

type QuestDetailScreenRouteProp = RouteProp<HomeStackParamList, 'QuestDetail'>;

interface Props {
  navigation: QuestDetailScreenNavigationProp;
  route: QuestDetailScreenRouteProp;
}

const QuestDetailScreen = ({ route, navigation }: Props) => {
  const { questId } = route.params;
  const { getQuestById, toggleTask } = useAppContext();
  const theme = useTheme();
  const quest = getQuestById(questId);

  if (!quest) {
    return <Text>クエストが見つかりません。</Text>;
  }

  const handleCompletePress = () => {
      navigation.navigate('RewardDraw', { questId: quest.id });
  }

  return (
    <View style={styles.container}>
        <View style={styles.header}>
            <Text variant="headlineMedium" style={styles.title}>{quest.title}</Text>
            <View style={styles.progressContainer}>
                <ProgressBar progress={quest.progress / 100} color={theme.colors.primary} style={styles.progressBar} />
                <Text style={styles.progressText}>{quest.progress}%</Text>
            </View>
        </View>

      <FlatList
        data={quest.tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskItem task={item} onToggle={() => toggleTask(quest.id, item.id)} />
        )}
        contentContainerStyle={styles.list}
      />

      <Button
        mode="contained"
        onPress={handleCompletePress}
        disabled={quest.progress < 100}
        style={styles.completeButton}
        icon="dice-multiple"
      >
        抽選へ進む
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
      marginBottom: 16,
  },
  title: {
      marginBottom: 12,
      textAlign: 'center',
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressBar: {
    flex: 1,
    height: 12,
    borderRadius: 6,
  },
  progressText: {
    marginLeft: 12,
    minWidth: 40,
    textAlign: 'right',
    fontWeight: 'bold',
  },
  list: {
    paddingBottom: 80, // To make space for the button
  },
  completeButton: {
    position: 'absolute',
    bottom: 24,
    left: 16,
    right: 16,
    paddingVertical: 8,
  },
});

export default QuestDetailScreen;
