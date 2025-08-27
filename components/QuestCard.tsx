
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text, ProgressBar, useTheme } from 'react-native-paper';
import { Quest } from '../types';

interface QuestCardProps {
  quest: Quest;
  onPress: () => void;
}

const QuestCard = ({ quest, onPress }: QuestCardProps) => {
  const theme = useTheme();
  const nextTask = quest.tasks.find(task => !task.isDone);

  return (
    <Card style={styles.card} onPress={onPress}>
      <Card.Content>
        <Text variant="titleMedium" style={styles.title}>{quest.title}</Text>
        <View style={styles.progressContainer}>
          <ProgressBar progress={quest.progress / 100} color={theme.colors.primary} style={styles.progressBar} />
          <Text style={styles.progressText}>{quest.progress}%</Text>
        </View>
        {nextTask && (
            <Text variant="bodySmall" style={styles.nextTask}>
                次のタスク: {nextTask.title}
            </Text>
        )}
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginVertical: 8,
    marginHorizontal: 16,
  },
  title: {
    marginBottom: 12,
    fontWeight: 'bold',
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressBar: {
    flex: 1,
    height: 8,
    borderRadius: 4,
  },
  progressText: {
    marginLeft: 12,
    minWidth: 40, // to prevent layout shift
    textAlign: 'right',
  },
  nextTask: {
      color: 'gray',
      fontStyle: 'italic',
  }
});

export default QuestCard;
