
import React, { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button, Card } from 'react-native-paper';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { useAppContext } from '../context/AppContext';
import { RootStackParamList } from '../types';

type RewardDrawScreenNavigationProp = StackNavigationProp<RootStackParamList, 'RewardDraw'>;
type RewardDrawScreenRouteProp = RouteProp<RootStackParamList, 'RewardDraw'>;

interface Props {
  navigation: RewardDrawScreenNavigationProp;
  route: RewardDrawScreenRouteProp;
}

const RewardDrawModal = ({ navigation, route }: Props) => {
  const { questId } = route.params;
  const { rewards, completeQuest } = useAppContext();
  const [isDrawing, setIsDrawing] = useState(true);
  const [drawnReward, setDrawnReward] = useState('');
  const [finalReward, setFinalReward] = useState<{id: string, title: string} | null>(null);

  useEffect(() => {
    // 重み付き抽選ロジック
    const weightedRewards: string[] = [];
    rewards.forEach(reward => {
        for(let i=0; i<reward.weight; i++) {
            weightedRewards.push(reward.title);
        }
    });

    const final = weightedRewards[Math.floor(Math.random() * weightedRewards.length)];
    const finalRewardObject = rewards.find(r => r.title === final)!;
    setFinalReward(finalRewardObject);

    // ルーレット風アニメーション
    const animationInterval = setInterval(() => {
        const randomReward = rewards[Math.floor(Math.random() * rewards.length)];
        setDrawnReward(randomReward.title);
    }, 80);

    // 2秒後に停止
    setTimeout(() => {
        clearInterval(animationInterval);
        setIsDrawing(false);
        setDrawnReward(final);
    }, 2000);

    return () => clearInterval(animationInterval);
  }, [rewards]);

  const handleClaim = () => {
      if (finalReward) {
          completeQuest(questId, finalReward.title);
          navigation.goBack();
      }
  }

  return (
    <View style={styles.container}>
        <Card style={styles.card}>
            <Card.Content style={styles.content}>
                <Text variant="headlineSmall" style={styles.title}>
                    {isDrawing ? '抽選中...' : 'ご褒美決定！'}
                </Text>
                <Text variant="displayMedium" style={styles.rewardText}>
                    {drawnReward}
                </Text>
                <Button
                    mode="contained"
                    onPress={handleClaim}
                    disabled={isDrawing}
                    style={styles.button}
                    icon="gift"
                >
                    受け取る
                </Button>
            </Card.Content>
        </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  card: {
      width: '90%',
      padding: 16,
  },
  content: {
      alignItems: 'center',
  },
  title: {
      marginBottom: 24,
  },
  rewardText: {
      marginVertical: 40,
      textAlign: 'center',
      minHeight: 100, // prevent layout shift
  },
  button: {
      marginTop: 24,
      width: '100%',
  }
});

export default RewardDrawModal;
