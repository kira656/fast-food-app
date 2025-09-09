import { Redirect, Slot } from 'expo-router';
import React from 'react';

export default function _layout() {
    const isAuth = false; // Replace with your actual authentication logic

    if (!isAuth) return <Redirect href="/(auth)/login"/>
  return (
<Slot/>
  )
    }