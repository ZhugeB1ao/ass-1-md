import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const ActionButtons = ({ likes, comments, shares }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.actionButton}>
        <Ionicons name="heart-outline" size={22} color="#333" />
        <Text style={styles.actionText}>{likes}</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.actionButton}>
        <Ionicons name="chatbubble-outline" size={20} color="#333" />
        <Text style={styles.actionText}>{comments}</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.actionButton}>
        <Ionicons name="share-social-outline" size={20} color="#333" />
        <Text style={styles.actionText}>{shares}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 10,
    marginTop: 10,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  actionText: {
    marginLeft: 5,
    fontSize: 14,
    color: '#333',
  },
});

export default ActionButtons;
