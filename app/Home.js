import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function Home() {
  const navigation = useNavigation();

  const resorts = [
    { id: 1, name: 'Shilhaandra Resort', route: 'Shilhaandra' },
    { id: 2, name: 'Guhantara Resort', route: 'Guhantara' },
    { id: 3, name: 'Jhari Resort', route: 'Jhari' },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f9f9f9' }}>
      <StatusBar barStyle="dark-content" backgroundColor="#f9f9f9" />
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          paddingHorizontal: 20,
        }}
      >
        <Text style={{ fontSize: 26, fontWeight: 'bold', marginBottom: 30 }}>
          Select a Resort
        </Text>

        {resorts.map((resort) => (
          <TouchableOpacity
            key={resort.id}
            style={{
              backgroundColor: '#4e73df',
              paddingVertical: 15,
              paddingHorizontal: 30,
              borderRadius: 12,
              marginVertical: 10,
              width: '90%',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.3,
              shadowRadius: 4,
              elevation: 5,
            }}
            onPress={() => navigation.navigate(resort.route)}
          >
            <Text style={{ color: '#fff', textAlign: 'center', fontSize: 18, fontWeight: '600' }}>
              {resort.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}
