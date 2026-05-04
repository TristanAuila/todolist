import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import {
  ArrowLeft,
  Calendar,
  Check,
  ChevronDown,
  Image as ImageIcon,
  Link2,
  Paperclip
} from 'lucide-react-native';
import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Priority, Task } from '../src/types';

export default function AddTaskScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('Medium Priority');
  const [dueDate, setDueDate] = useState(new Date().toISOString().split('T')[0]);
  const [category, setCategory] = useState('');
  const [showPriorityDropdown, setShowPriorityDropdown] = useState(false);

  const priorities: Priority[] = ['High Priority', 'Medium Priority', 'Low Priority'];

  const getPriorityColor = (p: Priority) => {
    switch (p) {
      case 'High Priority': return '#FF6B6B';
      case 'Medium Priority': return '#FFA94D';
      case 'Low Priority': return '#69DB7C';
    }
  };

  const saveTask = async () => {
    if (!title.trim()) return;

    const newTask: Task = {
      id: Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      priority,
      dueDate,
      completed: false,
      category: category || 'General',
      subtasks: [],
      createdAt: new Date().toISOString(),
    };

    try {
      const existing = await AsyncStorage.getItem('tasks');
      const tasks = existing ? JSON.parse(existing) : [];
      tasks.push(newTask);
      await AsyncStorage.setItem('tasks', JSON.stringify(tasks));
      router.back();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <ArrowLeft size={24} color="#1A1A2E" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>New Task</Text>
        <TouchableOpacity onPress={saveTask} style={styles.saveBtn}>
          <Text style={styles.saveText}>Save</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Title Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>TASK CREATION</Text>
          <Text style={styles.sublabel}>Define your next move.</Text>
          <TextInput
            style={styles.titleInput}
            placeholder="What needs to be done?"
            placeholderTextColor="#ADB5BD"
            value={title}
            onChangeText={setTitle}
            multiline
          />
        </View>

        {/* Description */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>DESCRIPTION & DETAILS</Text>
          <TextInput
            style={styles.descInput}
            placeholder="Add the specific requirements or any additional notes..."
            placeholderTextColor="#ADB5BD"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
          />
        </View>

        {/* Date Picker */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>TIMELINE</Text>
          <TouchableOpacity style={styles.dateButton}>
            <View style={styles.dateIcon}>
              <Calendar size={20} color="#7B61FF" />
            </View>
            <View>
              <Text style={styles.dateLabel}>Due Date</Text>
              <Text style={styles.dateValue}>{dueDate}</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Priority Selector */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>INTENSITY</Text>
          <TouchableOpacity 
            style={styles.priorityButton}
            onPress={() => setShowPriorityDropdown(!showPriorityDropdown)}
          >
            <View style={[styles.priorityDot, { backgroundColor: getPriorityColor(priority) }]} />
            <Text style={styles.priorityText}>{priority}</Text>
            <ChevronDown size={18} color="#868E96" />
          </TouchableOpacity>

          {showPriorityDropdown && (
            <View style={styles.dropdown}>
              {priorities.map((p) => (
                <TouchableOpacity
                  key={p}
                  style={styles.dropdownItem}
                  onPress={() => {
                    setPriority(p);
                    setShowPriorityDropdown(false);
                  }}
                >
                  <View style={[styles.priorityDot, { backgroundColor: getPriorityColor(p) }]} />
                  <Text style={styles.dropdownText}>{p}</Text>
                  {priority === p && <Check size={16} color="#7B61FF" />}
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Category */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>CATEGORY</Text>
          <TextInput
            style={styles.categoryInput}
            placeholder="e.g., Design, Development, Meeting..."
            placeholderTextColor="#ADB5BD"
            value={category}
            onChangeText={setCategory}
          />
        </View>

        {/* Attachments */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>ATTACHMENTS</Text>
          <View style={styles.attachmentButtons}>
            <TouchableOpacity style={styles.attachmentBtn}>
              <ImageIcon size={20} color="#7B61FF" />
              <Text style={styles.attachmentText}>Image</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.attachmentBtn}>
              <Link2 size={20} color="#7B61FF" />
              <Text style={styles.attachmentText}>Link</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.attachmentBtn}>
              <Paperclip size={20} color="#7B61FF" />
              <Text style={styles.attachmentText}>File</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Collaborators */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>COLLABORATORS</Text>
          <View style={styles.collaborators}>
            <View style={styles.avatarStack}>
              <View style={[styles.collabAvatar, { backgroundColor: '#FF6B6B', zIndex: 3 }]}>
                <Text style={styles.collabInitial}>JD</Text>
              </View>
              <View style={[styles.collabAvatar, { backgroundColor: '#4ECDC4', marginLeft: -10, zIndex: 2 }]}>
                <Text style={styles.collabInitial}>MK</Text>
              </View>
              <View style={[styles.collabAvatar, { backgroundColor: '#7B61FF', marginLeft: -10, zIndex: 1 }]}>
                <Text style={styles.collabInitial}>+</Text>
              </View>
            </View>
            <Text style={styles.collabText}>Add team members</Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Actions */}
      <View style={styles.bottomActions}>
        <TouchableOpacity style={styles.cancelBtn} onPress={() => router.back()}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.saveTaskBtn, !title.trim() && styles.saveTaskBtnDisabled]} 
          onPress={saveTask}
          disabled={!title.trim()}
        >
          <Text style={styles.saveTaskText}>Save Task</Text>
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
    backgroundColor: '#fff',
  },
  backBtn: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A2E',
  },
  saveBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#7B61FF',
    borderRadius: 20,
  },
  saveText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 11,
    fontWeight: '700',
    color: '#ADB5BD',
    letterSpacing: 1,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  sublabel: {
    fontSize: 24,
    fontWeight: '300',
    color: '#1A1A2E',
    marginBottom: 12,
  },
  titleInput: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1A1A2E',
    padding: 0,
    lineHeight: 28,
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
  dateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
  },
  dateIcon: {
    width: 40,
    height: 40,
    backgroundColor: '#F3F0FF',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  dateLabel: {
    fontSize: 12,
    color: '#868E96',
    marginBottom: 2,
  },
  dateValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A2E',
  },
  priorityButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
  },
  priorityDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  priorityText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A2E',
  },
  dropdown: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginTop: 8,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F3F5',
  },
  dropdownText: {
    flex: 1,
    fontSize: 15,
    color: '#1A1A2E',
    marginLeft: 12,
  },
  categoryInput: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    fontSize: 15,
    color: '#1A1A2E',
  },
  attachmentButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  attachmentBtn: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#F1F3F5',
  },
  attachmentText: {
    marginTop: 8,
    fontSize: 13,
    color: '#495057',
    fontWeight: '500',
  },
  collaborators: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
  },
  avatarStack: {
    flexDirection: 'row',
    marginRight: 12,
  },
  collabAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  collabInitial: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 12,
  },
  collabText: {
    fontSize: 14,
    color: '#868E96',
  },
  bottomActions: {
    flexDirection: 'row',
    padding: 20,
    paddingBottom: 30,
    backgroundColor: '#fff',
    gap: 12,
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 16,
    backgroundColor: '#F1F3F5',
    alignItems: 'center',
  },
  cancelText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#495057',
  },
  saveTaskBtn: {
    flex: 2,
    paddingVertical: 16,
    borderRadius: 16,
    backgroundColor: '#7B61FF',
    alignItems: 'center',
  },
  saveTaskBtnDisabled: {
    backgroundColor: '#D0D0D0',
  },
  saveTaskText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
});