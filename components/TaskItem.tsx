
import React from 'react';
import { StyleSheet } from 'react-native';
import { List, Checkbox, Text } from 'react-native-paper';
import { Task } from '../types';

interface TaskItemProps {
  task: Task;
  onToggle: () => void;
}

const TaskItem = ({ task, onToggle }: TaskItemProps) => {
  return (
    <List.Item
      title={task.title}
      titleStyle={task.isDone ? styles.doneText : {}}
      left={() => (
        <Checkbox
          status={task.isDone ? 'checked' : 'unchecked'}
          onPress={onToggle}
        />
      )}
      style={styles.item}
    />
  );
};

const styles = StyleSheet.create({
  item: {
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    marginVertical: 4,
  },
  doneText: {
    textDecorationLine: 'line-through',
    color: 'gray',
  },
});

export default TaskItem;
