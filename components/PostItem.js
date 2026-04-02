import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Avatar from './Avatar';
import ActionButtons from './ActionButtons';

const PostItem = ({ post, onAvatarPress }) => {
  return (
    <View style={styles.postContainer}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => onAvatarPress(post)}>
          <Avatar source={post.userAvatar} size={40} />
        </TouchableOpacity>
        <View style={styles.headerText}>
          <Text style={styles.userName}>{post.userName}</Text>
          <Text style={styles.userHandle}>{post.userHandle}</Text>
        </View>
      </View>
      
      {post.postImage && (
        <Image 
          source={post.postImage} 
          style={styles.postImage} 
          resizeMode="cover" 
        />
      )}
      
      <View style={styles.content}>
        <Text style={styles.caption}>
          <Text style={styles.captionUser}>{post.userName} </Text>
          {post.caption}
        </Text>
        
        <ActionButtons 
          likes={post.likes} 
          comments={post.comments} 
          shares={post.shares} 
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  postContainer: {
    marginBottom: 20,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },
  headerText: {
    marginLeft: 10,
  },
  userName: {
    fontWeight: 'bold',
    fontSize: 15,
  },
  userHandle: {
    color: '#8e8e8e',
    fontSize: 13,
  },
  postImage: {
    width: '100%',
    height: 300,
  },
  content: {
    padding: 10,
  },
  caption: {
    fontSize: 14,
    lineHeight: 18,
    marginBottom: 5,
  },
  captionUser: {
    fontWeight: 'bold',
  },
});

export default PostItem;
