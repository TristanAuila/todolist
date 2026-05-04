import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useFocusEffect } from 'expo-router';
import {
  CheckCircle2,
  ChevronRight,
  Clock,
  MoreHorizontal,
  Plus,
  TrendingUp,
  User
} from 'lucide-react-native';
import React, { useState } from 'react';
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Task, UserStats } from '../../src/types';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [stats, setStats] = useState<UserStats>({
    productivityScore: 0,
    completedTasksToday: 0,
    totalTasksToday: 0,
    streakDays: 0,
    avgTasksPerDay: 0,
  });

  const isToday = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  useFocusEffect(
    React.useCallback(() => {
      loadTasks();
    }, [])
  );

  const loadTasks = async () => {
    try {
      const data = await AsyncStorage.getItem('tasks');
      if (data !== null) {
        const allTasks: Task[] = JSON.parse(data);
        setTasks(allTasks);
        
        const total = allTasks.length;
        
        const todayTasksList = allTasks.filter(t => isToday(t.dueDate));
        const completedToday = todayTasksList.filter(t => t.completed).length;
        const todayTotal = todayTasksList.length;
        const productivityScore = todayTotal > 0 ? Math.round((completedToday / todayTotal) * 100) : 0;
        
        const completed = allTasks.filter(t => t.completed).length;
        
        setStats({
          productivityScore,
          completedTasksToday: completedToday,
          totalTasksToday: todayTotal,
          streakDays: 12,
          avgTasksPerDay: total > 0 ? parseFloat((completed / 7).toFixed(1)) : 0,
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  const todayTasks = tasks.filter(t => !t.completed && isToday(t.dueDate));
  const upcomingTasks = tasks.filter(t => !t.completed && !isToday(t.dueDate));
  const completedTasks = tasks.filter(t => t.completed);

  const getCurrentDate = () => {
    const today = new Date();
    const options: Intl.DateTimeFormatOptions = { 
      month: 'short', 
      day: 'numeric', 
      weekday: 'long' 
    };
    return today.toLocaleDateString('en-US', options);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High Priority': return '#FF6B6B';
      case 'Medium Priority': return '#FFA94D';
      case 'Low Priority': return '#69DB7C';
      default: return '#868E96';
    }
  };

  const navigateToAddTask = () => {
    router.push('/add-task');
  };

  const navigateToTaskDetails = (task: Task) => {
    router.push({
      pathname: '/task-details',
      params: { taskId: task.id }
    });
  };

  const navigateToCompleted = () => {
    router.push('/completed');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header - TopAppBar */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.userInfo}>
            <Image
              source={require('../../assets/images/icon.png')}
              style={styles.avatar}
            />
            <View>
              <Text style={styles.appName}>Kinetic Flow</Text>
              <View style={styles.statusBadge}>
                <View style={styles.statusDot} />
                <Text style={styles.statusText}>Focusing</Text>
              </View>
            </View>
          </View>
          <TouchableOpacity style={styles.settingsBtn}>
            <User size={22} color="#444" />
          </TouchableOpacity>
        </View>

        {/* Progress Ring Section */}
        <View style={styles.progressSection}>
          <View style={styles.progressRing}>
            <View style={styles.progressCircle}>
              <Text style={styles.progressPercent}>{stats.productivityScore}%</Text>
              <Text style={styles.progressLabel}>Productivity</Text>
            </View>
          </View>
          <View style={styles.dateInfo}>
            <Text style={styles.dateText}>{getCurrentDate()}</Text>
            <Text style={styles.taskCount}>{todayTasks.length} Tasks</Text>
          </View>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Today Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Today</Text>
            <TouchableOpacity>
              <MoreHorizontal size={20} color="#666" />
            </TouchableOpacity>
          </View>

          {todayTasks.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No tasks for today</Text>
            </View>
          ) : (
            todayTasks.map((task) => (
              <TouchableOpacity 
                key={task.id} 
                style={styles.taskCard}
                onPress={() => navigateToTaskDetails(task)}
              >
                <View style={styles.taskLeft}>
                  <View style={[styles.priorityIndicator, { backgroundColor: getPriorityColor(task.priority) }]} />
                  <View>
                    <Text style={styles.taskTitle}>{task.title}</Text>
                    <View style={styles.taskMeta}>
                      <Clock size={12} color="#666" />
                      <Text style={styles.taskTime}>{task.dueDate}</Text>
                    </View>
                  </View>
                </View>
                <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(task.priority) + '20' }]}>
                  <Text style={[styles.priorityText, { color: getPriorityColor(task.priority) }]}>
                    {task.priority}
                  </Text>
                </View>
              </TouchableOpacity>
            ))
          )}
        </View>

        {/* Upcoming Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Upcoming</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>

          {upcomingTasks.slice(0, 2).map((task) => (
            <TouchableOpacity 
              key={task.id} 
              style={styles.upcomingCard}
              onPress={() => navigateToTaskDetails(task)}
            >
              <View style={styles.upcomingLeft}>
                <View style={styles.dateBox}>
                  <Text style={styles.dateDay}>{new Date(task.dueDate).getDate()}</Text>
                  <Text style={styles.dateMonth}>
                    {new Date(task.dueDate).toLocaleString('default', { month: 'short' })}
                  </Text>
                </View>
                <View>
                  <Text style={styles.upcomingTitle}>{task.title}</Text>
                  <Text style={styles.upcomingCategory}>{task.category || 'General'}</Text>
                </View>
              </View>
              <ChevronRight size={20} color="#999" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Quick Stats */}
        <View style={styles.statsCard}>
          <View style={styles.statsHeader}>
            <TrendingUp size={20} color="#7B61FF" />
            <Text style={styles.statsTitle}>Weekly Progress</Text>
          </View>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{stats.streakDays || 0}</Text>
              <Text style={styles.statLabel}>Day Streak</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{stats.avgTasksPerDay || 0}</Text>
              <Text style={styles.statLabel}>Tasks/Day</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{completedTasks.length}</Text>
              <Text style={styles.statLabel}>Completed</Text>
            </View>
          </View>
        </View>

        {/* Completed Preview */}
        <TouchableOpacity style={styles.completedPreview} onPress={navigateToCompleted}>
          <View style={styles.completedLeft}>
            <CheckCircle2 size={24} color="#69DB7C" />
            <Text style={styles.completedText}>Completed Tasks</Text>
          </View>
          <View style={styles.completedCount}>
            <Text style={styles.completedNumber}>{completedTasks.length}</Text>
            <ChevronRight size={18} color="#999" />
          </View>
        </TouchableOpacity>
      </ScrollView>

      {/* FAB */}
      <TouchableOpacity style={styles.fab} onPress={navigateToAddTask}>
        <Plus size={28} color="#fff" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 12,
    borderWidth: 2,
    borderColor: '#7B61FF',
  },
  appName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A2E',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#69DB7C',
    marginRight: 4,
  },
  statusText: {
    fontSize: 12,
    color: '#69DB7C',
    fontWeight: '500',
  },
  settingsBtn: {
    padding: 8,
    backgroundColor: '#F1F3F5',
    borderRadius: 12,
  },
  progressSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressRing: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    borderColor: '#7B61FF',
    borderLeftColor: '#E9ECEF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  progressCircle: {
    alignItems: 'center',
  },
  progressPercent: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A1A2E',
  },
  progressLabel: {
    fontSize: 10,
    color: '#868E96',
    marginTop: -2,
  },
  dateInfo: {
    flex: 1,
  },
  dateText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A2E',
  },
  taskCount: {
    fontSize: 14,
    color: '#868E96',
    marginTop: 2,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A2E',
  },
  seeAll: {
    fontSize: 14,
    color: '#7B61FF',
    fontWeight: '600',
  },
  taskCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  taskLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  priorityIndicator: {
    width: 4,
    height: 40,
    borderRadius: 2,
    marginRight: 12,
  },
  taskTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A2E',
    marginBottom: 4,
  },
  taskMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  taskTime: {
    fontSize: 12,
    color: '#868E96',
    marginLeft: 4,
  },
  priorityBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  priorityText: {
    fontSize: 11,
    fontWeight: '600',
  },
  upcomingCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  upcomingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  dateBox: {
    width: 48,
    height: 48,
    backgroundColor: '#F1F3F5',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  dateDay: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A2E',
  },
  dateMonth: {
    fontSize: 11,
    color: '#868E96',
    textTransform: 'uppercase',
  },
  upcomingTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A2E',
    marginBottom: 2,
  },
  upcomingCategory: {
    fontSize: 12,
    color: '#868E96',
  },
  statsCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  statsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  statsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A2E',
    marginLeft: 8,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#7B61FF',
  },
  statLabel: {
    fontSize: 12,
    color: '#868E96',
    marginTop: 4,
  },
  completedPreview: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  completedLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  completedText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A2E',
    marginLeft: 12,
  },
  completedCount: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  completedNumber: {
    fontSize: 16,
    fontWeight: '700',
    color: '#69DB7C',
    marginRight: 8,
  },
  emptyState: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 30,
    alignItems: 'center',
  },
  emptyText: {
    color: '#868E96',
    fontSize: 14,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 30,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#7B61FF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#7B61FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
});