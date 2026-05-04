import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { ArrowLeft, CheckCircle2, TrendingUp } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Task } from '../src/types';

export default function CompletedScreen() {
  const [completedTasks, setCompletedTasks] = useState<Task[]>([]);

  useEffect(() => {
    loadCompletedTasks();
  }, []);

  const loadCompletedTasks = async () => {
    try {
      const data = await AsyncStorage.getItem('tasks');
      if (data) {
        const tasks: Task[] = JSON.parse(data);
        const completed = tasks.filter(t => t.completed).reverse();
        setCompletedTasks(completed);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const groupByDate = (tasks: Task[]) => {
    const groups: { [key: string]: Task[] } = {};
    
    tasks.forEach(task => {
      const date = new Date(task.createdAt).toDateString();
      if (!groups[date]) groups[date] = [];
      groups[date].push(task);
    });
    
    return groups;
  };

  const grouped = groupByDate(completedTasks);
  const today = new Date().toDateString();
  const yesterday = new Date(Date.now() - 86400000).toDateString();

  const getDateLabel = (dateStr: string) => {
    if (dateStr === today) return 'Today';
    if (dateStr === yesterday) return 'Yesterday';
    return new Date(dateStr).toLocaleDateString('en-US', { 
      weekday: 'long', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High Priority': return '#FF6B6B';
      case 'Medium Priority': return '#FFA94D';
      case 'Low Priority': return '#69DB7C';
      default: return '#868E96';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <ArrowLeft size={24} color="#1A1A2E" />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Completed</Text>
          <Text style={styles.headerSubtitle}>{completedTasks.length} Tasks Finished</Text>
        </View>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Stats Card */}
        <View style={styles.statsCard}>
          <View style={styles.statsIcon}>
            <TrendingUp size={24} color="#7B61FF" />
          </View>
          <View style={styles.statsContent}>
            <Text style={styles.statsTitle}>You&apos;re 15% more productive than last week.</Text>
            <View style={styles.statsRow}>
              <View style={styles.statBox}>
                <Text style={styles.statNumber}>12</Text>
                <Text style={styles.statLabel}>Days</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statNumber}>6.2</Text>
                <Text style={styles.statLabel}>Tasks/Day</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Task List */}
        {Object.keys(grouped).length === 0 ? (
          <View style={styles.emptyState}>
            <CheckCircle2 size={48} color="#DEE2E6" />
            <Text style={styles.emptyTitle}>No completed tasks yet</Text>
            <Text style={styles.emptyText}>Finish some tasks to see them here!</Text>
          </View>
        ) : (
          Object.entries(grouped).map(([date, tasks]) => (
            <View key={date} style={styles.section}>
              <Text style={styles.sectionTitle}>{getDateLabel(date)}</Text>
              {tasks.map((task) => (
                <View key={task.id} style={styles.taskCard}>
                  <View style={[styles.checkIcon, { backgroundColor: getPriorityColor(task.priority) + '20' }]}>
                    <CheckCircle2 size={18} color={getPriorityColor(task.priority)} />
                  </View>
                  <View style={styles.taskContent}>
                    <Text style={styles.taskTitle}>{task.title}</Text>
                    <Text style={styles.taskCategory}>{task.category}</Text>
                  </View>
                </View>
              ))}
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#fff',
  },
  backBtn: {
    padding: 8,
  },
  headerCenter: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A2E',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#868E96',
    marginTop: 2,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  statsCard: {
    backgroundColor: '#7B61FF',
    borderRadius: 24,
    padding: 24,
    marginBottom: 24,
    flexDirection: 'row',
  },
  statsIcon: {
    width: 48,
    height: 48,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  statsContent: {
    flex: 1,
  },
  statsTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    lineHeight: 26,
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 16,
  },
  statBox: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 12,
    padding: 12,
    minWidth: 70,
    alignItems: 'center',
  },
  statNumber: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
  },
  statLabel: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 12,
    marginTop: 2,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#ADB5BD',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
  },
  taskCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 8,
  },
  checkIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  taskContent: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A2E',
    textDecorationLine: 'line-through',
  },
  taskCategory: {
    fontSize: 12,
    color: '#868E96',
    marginTop: 2,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 100,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#495057',
    marginTop: 16,
  },
  emptyText: {
    fontSize: 14,
    color: '#868E96',
    marginTop: 4,
  },
});