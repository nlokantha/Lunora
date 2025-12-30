import * as Icons from "phosphor-react-native"
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

const SearchBar = () => {
  return (
    <View className="flex-row items-center justify-between space-x-2 border border-gray-300 rounded-3xl p-4">
        <View className="flex-row items-center space-x-1 border-r border-gray-300 pr-2 gap-4">
            <Icons.MapPinIcon size={24} color="green" weight="fill" />
            <Text>Bali, IDN</Text>
        </View>
      
      <Text>Where can i take you?</Text>
      <Icons.MagnifyingGlassIcon size={24} color="gray" />
    </View>
  )
}

export default SearchBar

const styles = StyleSheet.create({})