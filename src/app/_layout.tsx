import React from 'react'
import { Stack } from 'expo-router'
import { SQLiteProvider } from 'expo-sqlite'

import { migrarBanco } from '@/database/migrate'

export default function Layout() {
  return (
    <SQLiteProvider databaseName="desvia-ai.db" onInit={migrarBanco}>
      <Stack screenOptions={{ headerShown: false }} />
    </SQLiteProvider>
  )
}