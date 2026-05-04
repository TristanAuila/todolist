import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useLocalSearchParams } from 'expo-router';
import {
    ArrowLeft,
    CheckCircle2,
    Circle,
    Clock,
    Edit2,
    Flag,
    Trash2
} from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Subtask, Task } from '../src/types';

export default function TaskDetailsScreen() {
  const { taskId } = useLocalSearchParams();
  const [task, setTask] = useState<Task | null>(null);
  const [newSubtask, setNewSubtask] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    loadTask();
  }, []);

  const loadTask = async () => {
    try {
      const data = await AsyncStorage.getItem('tasks');
      if (data) {
        const tasks: Task[] = JSON.parse(data);
        const found = tasks.find(t => t.id === taskId);
        if (found) setTask(found);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const toggleComplete = async () => {
    if (!task) return;
    
    try {
      const data = await AsyncStorage.getItem('tasks');
      if (data) {
        const tasks: Task[] = JSON.parse(data);
        const updated = tasks.map(t => 
          t.id === taskId ? { ...t, completed: !t.completed } : t
        );
        await AsyncStorage.setItem('tasks', JSON.stringify(updated));
        setTask({ ...task, completed: !task.completed });
      }
    } catch (error) {
      console.log(error);
    }
  };

  const addSubtask = async () => {
    if (!task || !newSubtask.trim()) return;

    const subtask: Subtask = {
      id: Date.now().toString(),
      title: newSubtask.trim(),
      completed: false,
    };

    const updatedSubtasks = [...(task.subtasks || []), subtask];
    
    try {
      const data = await AsyncStorage.getItem('tasks');
      if (data) {
        const tasks: Task[] = JSON.parse(data);
        const updated = tasks.map(t => 
          t.id === taskId ? { ...t, subtasks: updatedSubtasks } : t
        );
        await AsyncStorage.setItem('tasks', JSON.stringify(updated));
        setTask({ ...task, subtasks: updatedSubtasks });
        setNewSubtask('');
      }
    } catch (error) {
      console.log(error);
    }
  };

  const toggleSubtask = async (subtaskId: string) => {
    if (!task) return;

    const updatedSubtasks = task.subtasks?.map(st => 
      st.id === subtaskId ? { ...st, completed: !st.completed } : st
    );

    try {
      const data = await AsyncStorage.getItem('tasks');
      if (data) {
        const tasks: Task[] = JSON.parse(data);
        const updated = tasks.map(t => 
          t.id === taskId ? { ...t, subtasks: updatedSubtasks } : t
        );
        await AsyncStorage.setItem('tasks', JSON.stringify(updated));
        setTask({ ...task, subtasks: updatedSubtasks });
      }
    } catch (error) {
      console.log(error);
    }
  };

  const deleteTask = async () => {
    Alert.alert(
      'Delete Task',
      'Are you sure you want to delete this task?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: async () => {
            try {
              const data = await AsyncStorage.getItem('tasks');
              if (data) {
                const tasks: Task[] = JSON.parse(data);
                const filtered = tasks.filter(t => t.id !== taskId);
                await AsyncStorage.setItem('tasks', JSON.stringify(filtered));
                router.back();
              }
            } catch (error) {
              console.log(error);
            }
          }
        }
      ]
    );
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High Priority': return '#FF6B6B';
      case 'Medium Priority': return '#FFA94D';
      case 'Low Priority': return '#69DB7C';
      default: return '#868E96';
    }
  };

  if (!task) return null;

  const completedSubtasks = task.subtasks?.filter(st => st.completed).length || 0;
  const totalSubtasks = task.subtasks?.length || 0;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <ArrowLeft size={24} color="#1A1A2E" />
        </TouchableOpacity>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerBtn} onPress={() => setIsEditing(!isEditing)}>
            <Edit2 size={20} color="#444" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerBtn} onPress={deleteTask}>
            <Trash2 size={20} color="#FF6B6B" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Priority Badge */}
        <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(task.priority) + '20' }]}>
          <Flag size={14} color={getPriorityColor(task.priority)} />
          <Text style={[styles.priorityText, { color: getPriorityColor(task.priority) }]}>
            {task.priority}
          </Text>
        </View>

        {/* Title */}
        {isEditing ? (
          <TextInput
            style={styles.titleInput}
            value={task.title}
            onChangeText={(text) => setTask({ ...task, title: text })}
            multiline
          />
        ) : (
          <Text style={styles.title}>{task.title}</Text>
        )}

        {/* Meta Info */}
        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Clock size={16} color="#868E96" />
            <Text style={styles.metaText}>{task.dueDate}</Text>
          </View>
          <View style={styles.metaItem}>
            <View style={[styles.categoryDot, { backgroundColor: '#7B61FF' }]} />
            <Text style={styles.metaText}>{task.category}</Text>
          </View>
        </View>

        {/* Description */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          {isEditing ? (
            <TextInput
              style={styles.descInput}
              value={task.description}
              onChangeText={(text) => setTask({ ...task, description: text })}
              multiline
              numberOfLines={4}
            />
          ) : (
            <Text style={styles.description}>
              {task.description || 'No description provided.'}
            </Text>
          )}
        </View>

        {/* Image Placeholder */}
        <View style={styles.imagePlaceholder}>
          <View style={styles.imageIcon}>
            <View style={styles.placeholderShape} />
          </View>
          <Text style={styles.imageText}>Task reference image</Text>
        </View>

        {/* Subtasks */}
        <View style={styles.section}>
          <View style={styles.subtaskHeader}>
            <Text style={styles.sectionTitle}>Execution Roadmap</Text>
            <Text style={styles.subtaskProgress}>
              {completedSubtasks}/{totalSubtasks}
            </Text>
          </View>

          {task.subtasks?.map((subtask) => (
            <TouchableOpacity
              key={subtask.id}
              style={styles.subtaskItem}
              onPress={() => toggleSubtask(subtask.id)}
            >
              {subtask.completed ? (
                <CheckCircle2 size={22} color="#69DB7C" />
              ) : (
                <Circle size={22} color="#ADB5BD" />
              )}
              <Text style={[
                styles.subtaskText,
                subtask.completed && styles.subtaskCompleted
              ]}>
                {subtask.title}
              </Text>
            </TouchableOpacity>
          ))}

          {/* Add Subtask */}
          <View style={styles.addSubtask}>
            <TextInput
              style={styles.subtaskInput}
              placeholder="+ Add Subtask"
              placeholderTextColor="#868E96"
              value={newSubtask}
              onChangeText={setNewSubtask}
              onSubmitEditing={addSubtask}
            />
          </View>
        </View>

        {/* Collaborators */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Collaborators</Text>
          <View style={styles.collaborators}>
            {[1, 2, 3].map((i) => (
              <View key={i} style={[styles.collabAvatar, { marginLeft: i > 1 ? -8 : 0 }]}>
                <Image
                  source={{ uri: `https://i.pravatar.cc/150?img=${i + 10}` }}
                  style={styles.collabImage}
                />
              </View>
            ))}
            <TouchableOpacity style={styles.addCollab}>
              <Text style={styles.addCollabText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Action */}
      <View style={styles.bottomAction}>
        <TouchableOpacity 
          style={[styles.completeBtn, task.completed && styles.completedBtn]}
          onPress={toggleComplete}
        >
          <CheckCircle2 size={20} color={task.completed ? '#69DB7C' : '#fff'} />
          <Text style={[styles.completeText, task.completed && styles.completedText]}>
            {task.completed ? 'Completed' : 'Mark as Complete'}
          </Text>
        </TouchableOpacity>
      </View>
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
  },
  backBtn: {
    padding: 8,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  headerBtn: {
    padding: 8,
    backgroundColor: '#fff',
    borderRadius: 12,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  priorityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 16,
  },
  priorityText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1A1A2E',
    lineHeight: 36,
    marginBottom: 16,
  },
  titleInput: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1A1A2E',
    padding: 0,
    marginBottom: 16,
    lineHeight: 36,
  },
  metaRow: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 24,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 14,
    color: '#868E96',
    marginLeft: 6,
  },
  categoryDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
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
  description: {
    fontSize: 15,
    color: '#495057',
    lineHeight: 24,
  },
  descInput: {
    fontSize: 15,
    color: '#495057',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    height: 120,
    textAlignVertical: 'top',
  },
  imagePlaceholder: {
    backgroundColor: '#1A1A2E',
    borderRadius: 20,
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  imageIcon: {
    width: 60,
    height: 60,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderShape: {
    width: 24,
    height: 36,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 12,
  },
  imageText: {
    color: 'rgba(255,255,255,0.5)',
    marginTop: 12,
    fontSize: 13,
  },
  subtaskHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  subtaskProgress: {
    fontSize: 13,
    color: '#7B61FF',
    fontWeight: '600',
  },
  subtaskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  subtaskText: {
    fontSize: 15,
    color: '#1A1A2E',
    marginLeft: 12,
    flex: 1,
  },
  subtaskCompleted: {
    textDecorationLine: 'line-through',
    color: '#ADB5BD',
  },
  addSubtask: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: '#DEE2E6',
  },
  subtaskInput: {
    fontSize: 15,
    color: '#1A1A2E',
  },
  collaborators: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  collabAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#fff',
    overflow: 'hidden',
  },
  collabImage: {
    width: 40,
    height: 40,
  },
  addCollab: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F1F3F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: -8,
    borderWidth: 3,
    borderColor: '#fff',
  },
  addCollabText: {
    fontSize: 18,
    color: '#868E96',
    fontWeight: '600',
  },
  bottomAction: {
    padding: 20,
    paddingBottom: 30,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#F1F3F5',
  },
  completeBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#7B61FF',
    paddingVertical: 16,
    borderRadius: 16,
    gap: 8,
  },
  completedBtn: {
    backgroundColor: '#E9F5E9',
  },
  completeText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  completedText: {
    color: '#69DB7C',
  },
});