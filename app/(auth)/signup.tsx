import { Button } from '@react-navigation/elements'
import { router } from 'expo-router'
import React from 'react'
import { Text, View } from 'react-native'

const signup = () => {
  return (
    <View>
      <Text>signup</Text>
      <Button onPress={() => router.push("/(auth)/login")}>
        Go to Login
      </Button>
    </View>
  )}

export default signup