import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, ActivityIndicator } from 'react-native';
import axios from 'axios';

export default function Shil() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSheetData = async () => {
      try {
        const url =
          'https://sheets.googleapis.com/v4/spreadsheets/1cyGhrM7U05bC9AsuAz4IWmARD7IXzO6qhTV_ePW693Q/values/Shilhandara!A1:L30?key=AIzaSyB9YywwK8TZmjAK4mB5TXNBjS9N9RXyGcQ';

        const response = await axios.get(url);
        const rows = response.data.values;

        // Extract headers from first row
        const headers = rows[0];
        const formatted = rows.slice(1).map((r) => {
          let obj = {};
          headers.forEach((h, i) => {
            obj[h] = r[i] || '';
          });
          return obj;
        });

        setData(formatted);
      } catch (error) {
        console.error('Error fetching sheet data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSheetData();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#4e73df" />
        <Text style={{ marginTop: 10, color: '#555' }}>Loading data...</Text>
      </View>
    );
  }

  return (
    <ScrollView horizontal>
      <ScrollView style={{ flex: 1, backgroundColor: '#f8f9fa' }}>
        <Text
          style={{
            fontSize: 22,
            fontWeight: 'bold',
            textAlign: 'center',
            marginVertical: 20,
            color: '#333',
          }}
        >
          Shilhaandra Resort - Daily Report
        </Text>

        {/* Table Header */}
        <View
          style={{
            flexDirection: 'row',
            backgroundColor: '#4e73df',
            padding: 10,
            borderTopLeftRadius: 8,
            borderTopRightRadius: 8,
          }}
        >
          {Object.keys(data[0] || {}).map((key, i) => (
            <Text
              key={i}
              style={{
                flex: 1,
                color: 'white',
                fontWeight: 'bold',
                fontSize: 13,
                minWidth: 100,
                textAlign: 'center',
              }}
            >
              {key}
            </Text>
          ))}
        </View>

        {/* Table Rows */}
        {data.map((row, index) => (
          <View
            key={index}
            style={{
              flexDirection: 'row',
              backgroundColor: index % 2 === 0 ? '#ffffff' : '#e9ecef',
              padding: 10,
            }}
          >
            {Object.values(row).map((value, i) => (
              <Text
                key={i}
                style={{
                  flex: 1,
                  fontSize: 12,
                  color: '#333',
                  minWidth: 100,
                  textAlign: 'center',
                }}
              >
                {value}
              </Text>
            ))}
          </View>
        ))}
      </ScrollView>
    </ScrollView>
  );
}
