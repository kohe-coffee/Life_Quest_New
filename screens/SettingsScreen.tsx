
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, List } from 'react-native-paper';

const SettingsScreen = () => {
  return (
    <View style={styles.container}>
        <List.Section>
            <List.Subheader>基本設定</List.Subheader>
            <List.Item
                title="ご褒美リスト編集"
                left={() => <List.Icon icon="gift" />}
                onPress={() => console.log('ご褒美リスト編集')}
            />
            <List.Item
                title="通知設定"
                left={() => <List.Icon icon="bell" />}
                onPress={() => console.log('通知設定')}
            />
        </List.Section>
        <List.Section>
            <List.Subheader>データ管理</List.Subheader>
            <List.Item
                title="データをエクスポート"
                left={() => <List.Icon icon="export" />}
                onPress={() => console.log('データをエクスポート')}
            />
             <List.Item
                title="データをリセット"
                titleStyle={{ color: 'red' }}
                left={() => <List.Icon color={'red'} icon="delete-forever" />}
                onPress={() => console.log('データをリセット')}
            />
        </List.Section>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default SettingsScreen;
