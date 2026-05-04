import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import {
    ChevronLeft,
    ChevronRight,
    Clock
} from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Task } from '../../src/types';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export default function CalendarScreen() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(new Date());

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

    const getDaysInMonth = (year: number, month: number) => {
        return new Date(year, month + 1, 0).getDate();
    };

    const getFirstDayOfMonth = (year: number, month: number) => {
        return new Date(year, month, 1).getDay();
    };

    const generateCalendarDays = () => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        const daysInMonth = getDaysInMonth(year, month);
        const firstDay = getFirstDayOfMonth(year, month);
        
        const days: (number | null)[] = [];
        
        for (let i = 0; i < firstDay; i++) {
            days.push(null);
        }
        
        for (let i = 1; i <= daysInMonth; i++) {
            days.push(i);
        }
        
        return days;
    };

    const getTasksForDate = (day: number) => {
        if (!day) return [];
        const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
        return tasks.filter(task => {
            const taskDate = new Date(task.dueDate);
            return taskDate.toDateString() === date.toDateString();
        });
    };

    const isToday = (day: number) => {
        const today = new Date();
        return day === today.getDate() && 
               currentDate.getMonth() === today.getMonth() && 
               currentDate.getFullYear() === today.getFullYear();
    };

    const isSelected = (day: number) => {
        return day === selectedDate.getDate() && 
               currentDate.getMonth() === selectedDate.getMonth() && 
               currentDate.getFullYear() === selectedDate.getFullYear();
    };

    const goToPreviousMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };

    const goToNextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };

    const selectDate = (day: number) => {
        setSelectedDate(new Date(currentDate.getFullYear(), currentDate.getMonth(), day));
    };

    const navigateToTaskDetails = (task: Task) => {
        router.push({
            pathname: '/task-details',
            params: { taskId: task.id }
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

    const calendarDays = generateCalendarDays();
    const selectedDayTasks = getTasksForDate(selectedDate.getDate());

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Focus Calendar</Text>
                <Text style={styles.headerSubtitle}>Plan your week ahead</Text>
            </View>

            <View style={styles.calendarContainer}>
                <View style={styles.monthHeader}>
                    <TouchableOpacity onPress={goToPreviousMonth} style={styles.navBtn}>
                        <ChevronLeft size={24} color="#1A1A2E" />
                    </TouchableOpacity>
                    <Text style={styles.monthTitle}>
                        {MONTHS[currentDate.getMonth()]} {currentDate.getFullYear()}
                    </Text>
                    <TouchableOpacity onPress={goToNextMonth} style={styles.navBtn}>
                        <ChevronRight size={24} color="#1A1A2E" />
                    </TouchableOpacity>
                </View>

                <View style={styles.daysHeader}>
                    {DAYS.map((day) => (
                        <Text key={day} style={styles.dayText}>{day}</Text>
                    ))}
                </View>

                <View style={styles.calendarGrid}>
                    {calendarDays.map((day, index) => (
                        <TouchableOpacity
                            key={index}
                            style={[
                                styles.dayCell,
                                isToday(day as number) && styles.todayCell,
                                isSelected(day as number) && styles.selectedCell
                            ]}
                            onPress={() => day && selectDate(day)}
                            disabled={!day}
                        >
                            {day && (
                                <>
                                    <Text style={[
                                        styles.dayNumber,
                                        isToday(day) && styles.todayText,
                                        isSelected(day) && styles.selectedText
                                    ]}>
                                        {day}
                                    </Text>
                                    {getTasksForDate(day).length > 0 && (
                                        <View style={[styles.taskDot, { backgroundColor: '#7B61FF' }]} />
                                    )}
                                </>
                            )}
                        </TouchableOpacity>
                    ))}
                </View>
            </View>

            <View style={styles.selectedTasks}>
                <Text style={styles.selectedDateTitle}>
                    {MONTHS[selectedDate.getMonth()]} {selectedDate.getDate()}, {selectedDate.getFullYear()}
                </Text>
                
                <ScrollView style={styles.tasksList} showsVerticalScrollIndicator={false}>
                    {selectedDayTasks.length === 0 ? (
                        <View style={styles.emptyState}>
                            <Text style={styles.emptyText}>No tasks for this day</Text>
                        </View>
                    ) : (
                        selectedDayTasks.map((task) => (
                            <TouchableOpacity
                                key={task.id}
                                style={styles.taskCard}
                                onPress={() => navigateToTaskDetails(task)}
                            >
                                <View style={[styles.priorityBar, { backgroundColor: getPriorityColor(task.priority) }]} />
                                <View style={styles.taskContent}>
                                    <Text style={styles.taskTitle}>{task.title}</Text>
                                    <View style={styles.taskMeta}>
                                        <Clock size={12} color="#666" />
                                        <Text style={styles.taskTime}>{task.dueDate}</Text>
                                        <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(task.priority) + '20' }]}>
                                            <Text style={[styles.priorityText, { color: getPriorityColor(task.priority) }]}>
                                                {task.priority}
                                            </Text>
                                        </View>
                                    </View>
                                </View>
                            </TouchableOpacity>
                        ))
                    )}
                </ScrollView>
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
    calendarContainer: {
        backgroundColor: '#fff',
        marginHorizontal: 20,
        marginTop: 16,
        borderRadius: 20,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    monthHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    navBtn: {
        padding: 8,
    },
    monthTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1A1A2E',
    },
    daysHeader: {
        flexDirection: 'row',
        marginBottom: 8,
    },
    dayText: {
        flex: 1,
        textAlign: 'center',
        fontSize: 12,
        fontWeight: '600',
        color: '#868E96',
    },
    calendarGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    dayCell: {
        width: '14.28%',
        aspectRatio: 1,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
    },
    todayCell: {
        backgroundColor: '#7B61FF',
    },
    selectedCell: {
        backgroundColor: '#F3F0FF',
        borderWidth: 2,
        borderColor: '#7B61FF',
    },
    dayNumber: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1A1A2E',
    },
    todayText: {
        color: '#fff',
    },
    selectedText: {
        color: '#7B61FF',
    },
    taskDot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        marginTop: 2,
    },
    selectedTasks: {
        flex: 1,
        marginTop: 20,
        paddingHorizontal: 20,
    },
    selectedDateTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1A1A2E',
        marginBottom: 12,
    },
    tasksList: {
        flex: 1,
    },
    emptyState: {
        padding: 20,
        alignItems: 'center',
    },
    emptyText: {
        fontSize: 14,
        color: '#868E96',
    },
    taskCard: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 12,
        marginBottom: 8,
        flexDirection: 'row',
        alignItems: 'center',
    },
    priorityBar: {
        width: 4,
        height: '100%',
        borderRadius: 2,
        marginRight: 12,
        minHeight: 50,
    },
    taskContent: {
        flex: 1,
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
        marginLeft: 8,
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 8,
    },
    priorityText: {
        fontSize: 10,
        fontWeight: '600',
    },
});