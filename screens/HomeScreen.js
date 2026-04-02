import React from 'react';
import { FlatList, SafeAreaView, StyleSheet, View } from 'react-native';
import PostItem from '../components/PostItem';
import { posts } from '../data/mockData';

const HomeScreen = ({ navigation }) => {
  const handleAvatarPress = (userData) => {
    navigation.navigate('Profile', { userData });
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PostItem 
            post={item} 
            onAvatarPress={handleAvatarPress} 
          />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 40,
  },
  listContent: {
    paddingBottom: 20,
  },
});

export default HomeScreen;
