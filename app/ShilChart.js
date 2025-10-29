import React, { useEffect, useState } from 'react';
import { View, Text, Dimensions, ActivityIndicator, ScrollView } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import axios from 'axios';

export default function ShilChart() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSheetData = async () => {
      try {
        const url =
          'https://sheets.googleapis.com/v4/spreadsheets/1cyGhrM7U05bC9AsuAz4IWmARD7IXzO6qhTV_ePW693Q/values/Shilhandara!A2:L30?key=AIzaSyB9YywwK8TZmjAK4mB5TXNBjS9N9RXyGcQ';

        const response = await axios.get(url);
        const rows = response.data.values || [];

        const formatted = rows.map((r) => ({
          date: r[0],
          totalSales: parseFloat(r[11] || 0), // Column L = Total Sales
        }));

        setData(formatted);
      } catch (error) {
        console.error('Error fetching chart data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSheetData();
  }, []);

  if (loading) {
    return <ActivityIndicator size="large" color="#0000ff" style={{ flex: 1 }} />;
  }

  const labels = data.map((item) => item.date);
  const values = data.map((item) => item.totalSales);

  return (
    <ScrollView style={{ flex: 1, padding: 20 }}>
      <Text
        style={{
          fontSize: 22,
          fontWeight: 'bold',
          textAlign: 'center',
          marginBottom: 20,
        }}
      >
        Shilhaandra Resort - Total Sales (Line Chart)
      </Text>

      <LineChart
        data={{
          labels: labels,
          datasets: [{ data: values }],
        }}
        width={Dimensions.get('window').width - 40}
        height={250}
        yAxisLabel="₹"
        chartConfig={{
          backgroundColor: '#fff',
          backgroundGradientFrom: '#36D1DC',
          backgroundGradientTo: '#5B86E5',
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(255,255,255,${opacity})`,
          labelColor: () => '#fff',
        }}
        bezier
        style={{ borderRadius: 10 }}
      />
    </ScrollView>
  );
}
