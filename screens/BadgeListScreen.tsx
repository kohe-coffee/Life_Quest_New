
import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Text, Card, Title, Paragraph } from 'react-native-paper';
import { useAppContext } from '../context/AppContext';

const BadgeListScreen = () => {
    const { badges } = useAppContext();

  return (
    <View style={styles.container}>
        {badges.length === 0 ? (
            <View style={styles.emptyContainer}>
                <Text variant='headlineSmall'>まだバッジがありません</Text>
                <Text variant='bodyMedium'>クエストを達成してバッジを集めよう！</Text>
            </View>
        ) : (
            <FlatList
                data={badges}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <Card style={styles.card}>
                        <Card.Content>
                            <Title>{item.questTitle}</Title>
                            <Paragraph>達成日: {new Date(item.achievedDate).toLocaleDateString()}</Paragraph>
                            <Paragraph>所要日数: {item.duration}日</Paragraph>
                        </Card.Content>
                    </Card>
                )}
                contentContainerStyle={styles.list}
            />
        )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  list: {
      padding: 16,
  },
  card: {
      marginVertical: 8,
  }
});

export default BadgeListScreen;
