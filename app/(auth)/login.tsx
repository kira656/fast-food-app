import { Button } from '@react-navigation/elements'
import { router } from 'expo-router'
import React from 'react'
import { Text, View } from 'react-native'

const login = () => {
  return (
    <View>
      <Text>login</Text>
<Button onPress={() => router.push("/(auth)/signup")}>
  Go to Signup
</Button>

    </View>
  )
}

export default login