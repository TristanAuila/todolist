import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import {
    Calendar,
    CheckCircle2,
    ChevronRight,
    Clock,
    Filter,
    Plus,
    Search
} from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Priority, Task } from '../../src/types';

export default function TasksScreen() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [filter, setFilter] = useState<'all' | 'today' | 'upcoming' | 'completed'>('all');
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        loadTasks();
    }, []);

    const loadTasks = async () => {
        try {
            const data = await AsyncStorage.getItem('tasks');
            if (data !== null) {
                setTasks(JSON.parse(data));
            }
        } catch (error) {
            console.log(error);
        }
    };

    const isToday = (dateStr: string) => {
        const date = new Date(dateStr);
        const today = new Date();
        return date.toDateString() === today.toDateString();
    };

    const filteredTasks = tasks.filter(task => {
        if (filter === 'today') return !task.completed && isToday(task.dueDate);
        if (filter === 'upcoming') return !task.completed && !isToday(task.dueDate);
        if (filter === 'completed') return task.completed;
        return !task.completed;
    }).filter(task => 
        task.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'High Priority': return '#FF6B6B';
            case 'Medium Priority': return '#FFA94D';
            case 'Low Priority': return '#69DB7C';
            default: return '#868E96';
        }
    };

    const navigateToTaskDetails = (task: Task) => {
        router.push({
            pathname: '/task-details',
            params: { taskId: task.id }
        });
    };

    const navigateToAddTask = () => {
        router.push('/add-task');
    };

    const activeTasks = tasks.filter(t => !t.completed).length;
    const completedTasks = tasks.filter(t => t.completed).length;

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>All Tasks</Text>
                <Text style={styles.headerSubtitle}>{activeTasks} active, {completedTasks} completed</Text>
            </View>

            <View style={styles.searchContainer}>
                <View style={styles.searchBox}>
                    <Search size={18} color="#868E96" />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search tasks..."
                        placeholderTextColor="#868E96"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                </View>
                <TouchableOpacity style={styles.filterBtn}>
                    <Filter size={20} color="#7B61FF" />
                </TouchableOpacity>
            </View>

            <View style={styles.filters}>
                <TouchableOpacity 
                    style={[styles.filterTab, filter === 'all' && styles.filterTabActive]}
                    onPress={() => setFilter('all')}
                >
                    <Text style={[styles.filterText, filter === 'all' && styles.filterTextActive]}>All</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                    style={[styles.filterTab, filter === 'today' && styles.filterTabActive]}
                    onPress={() => setFilter('today')}
                >
                    <Text style={[styles.filterText, filter === 'today' && styles.filterTextActive]}>Today</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                    style={[styles.filterTab, filter === 'upcoming' && styles.filterTabActive]}
                    onPress={() => setFilter('upcoming')}
                >
                    <Text style={[styles.filterText, filter === 'upcoming' && styles.filterTextActive]}>Upcoming</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                    style={[styles.filterTab, filter === 'completed' && styles.filterTabActive]}
                    onPress={() => setFilter('completed')}
                >
                    <Text style={[styles.filterText, filter === 'completed' && styles.filterTextActive]}>Done</Text>
                </TouchableOpacity>
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {filteredTasks.length === 0 ? (
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyText}>No tasks found</Text>
                    </View>
                ) : (
                    filteredTasks.map((task) => (
                        <TouchableOpacity 
                            key={task.id} 
                            style={styles.taskCard}
                            onPress={() => navigateToTaskDetails(task)}
                        >
                            <View style={styles.taskLeft}>
                                <View style={[styles.priorityIndicator, { backgroundColor: getPriorityColor(task.priority) }]} />
                                <View style={styles.taskInfo}>
                                    <Text style={[styles.taskTitle, task.completed && styles.taskCompleted]}>
                                        {task.title}
                                    </Text>
                                    <View style={styles.taskMeta}>
                                        <Clock size={12} color="#666" />
                                        <Text style={styles.taskTime}>{task.dueDate}</Text>
                                        {task.category && (
                                            <>
                                                <Text style={styles.taskCategory}>• {task.category}</Text>
                                            </>
                                        )}
                                    </View>
                                </View>
                            </View>
                            <View style={styles.taskRight}>
                                {task.completed ? (
                                    <CheckCircle2 size={22} color="#69DB7C" />
                                ) : (
                                    <ChevronRight size={20} color="#999" />
                                )}
                            </View>
                        </TouchableOpacity>
                    ))
                )}
                <View style={{ height: 100 }} />
            </ScrollView>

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
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 16,
        backgroundColor: '#fff',
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: '700',
        color: '#1A1A2E',
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#868E96',
        marginTop: 4,
    },
    searchContainer: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        paddingVertical: 12,
        gap: 12,
    },
    searchBox: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 12,
        paddingHorizontal: 12,
        height: 44,
    },
    searchInput: {
        flex: 1,
        marginLeft: 8,
        fontSize: 15,
        color: '#1A1A2E',
    },
    filterBtn: {
        width: 44,
        height: 44,
        backgroundColor: '#fff',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    filters: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        gap: 8,
        marginBottom: 12,
    },
    filterTab: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: '#fff',
    },
    filterTabActive: {
        backgroundColor: '#7B61FF',
    },
    filterText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#868E96',
    },
    filterTextActive: {
        color: '#fff',
    },
    content: {
        flex: 1,
        paddingHorizontal: 20,
    },
    emptyState: {
        padding: 40,
        alignItems: 'center',
    },
    emptyText: {
        fontSize: 15,
        color: '#868E96',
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
    taskInfo: {
        flex: 1,
    },
    taskTitle: {
        fontSize: 15,
        fontWeight: '600',
        color: '#1A1A2E',
        marginBottom: 4,
    },
    taskCompleted: {
        textDecorationLine: 'line-through',
        color: '#ADB5BD',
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
    taskCategory: {
        fontSize: 12,
        color: '#868E96',
        marginLeft: 8,
    },
    taskRight: {
        marginLeft: 12,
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