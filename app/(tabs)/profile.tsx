import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import {
    Award,
    Bell,
    Calendar,
    ChevronRight,
    Clock,
    Edit3,
    LogOut,
    Settings,
    Shield,
    Star,
    Target,
    TrendingUp,
    User,
    Zap
} from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Task } from '../../src/types';

export default function ProfileScreen() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [userName, setUserName] = useState('Productive User');
    const [userEmail, setUserEmail] = useState('user@productivity.app');
    const [stats, setStats] = useState({
        totalTasks: 0,
        completedTasks: 0,
        streakDays: 12,
        hoursFocused: 48,
    });

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const data = await AsyncStorage.getItem('tasks');
            if (data) {
                const allTasks: Task[] = JSON.parse(data);
                setTasks(allTasks);
                
                const completed = allTasks.filter(t => t.completed).length;
                setStats(prev => ({
                    ...prev,
                    totalTasks: allTasks.length,
                    completedTasks: completed,
                }));
            }

            const profileData = await AsyncStorage.getItem('userProfile');
            if (profileData) {
                const profile = JSON.parse(profileData);
                setUserName(profile.name || 'Productive User');
                setUserEmail(profile.username || 'user@productivity.app');
            }
        } catch (error) {
            console.log(error);
        }
    };

    const getCompletionRate = () => {
        if (stats.totalTasks === 0) return 0;
        return Math.round((stats.completedTasks / stats.totalTasks) * 100);
    };

    const menuItems = [
        { icon: Target, title: 'My Goals', subtitle: 'Set and track your objectives', color: '#7B61FF' },
        { icon: Calendar, title: 'Schedule', subtitle: 'Manage your availability', color: '#FF6B6B' },
        { icon: Bell, title: 'Notifications', subtitle: 'Configure reminders', color: '#FFA94D' },
        { icon: Shield, title: 'Privacy', subtitle: 'Data and security settings', color: '#69DB7C' },
        { icon: Settings, title: 'Settings', subtitle: 'App preferences', color: '#868E96' },
    ];

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Profile</Text>
                    <TouchableOpacity style={styles.editBtn} onPress={() => router.push('/edit-profile')}>
                        <Edit3 size={18} color="#7B61FF" />
                    </TouchableOpacity>
                </View>

                <View style={styles.profileCard}>
                    <View style={styles.avatarContainer}>
                        <Image
                            source={require('../../assets/images/icon.png')}
                            style={styles.avatar}
                        />
                        <View style={styles.statusBadge}>
                            <Zap size={12} color="#fff" />
                        </View>
                    </View>
                    <Text style={styles.userName}>{userName}</Text>
                    <Text style={styles.userEmail}>{userEmail}</Text>
                    
                    <View style={styles.statsRow}>
                        <View style={styles.statBox}>
                            <Text style={styles.statValue}>{stats.completedTasks}</Text>
                            <Text style={styles.statLabel}>Completed</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statBox}>
                            <Text style={styles.statValue}>{stats.streakDays}</Text>
                            <Text style={styles.statLabel}>Day Streak</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statBox}>
                            <Text style={styles.statValue}>{getCompletionRate()}%</Text>
                            <Text style={styles.statLabel}>Success</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.progressCard}>
                    <View style={styles.progressHeader}>
                        <TrendingUp size={20} color="#7B61FF" />
                        <Text style={styles.progressTitle}>Weekly Progress</Text>
                    </View>
                    <View style={styles.progressBar}>
                        <View style={[styles.progressFill, { width: `${getCompletionRate()}%` }]} />
                    </View>
                    <Text style={styles.progressText}>
                        {stats.completedTasks} of {stats.totalTasks} tasks completed
                    </Text>
                </View>

                <View style={styles.achievements}>
                    <Text style={styles.sectionTitle}>Achievements</Text>
                    <View style={styles.achievementsGrid}>
                        <View style={[styles.achievementCard, { backgroundColor: '#F3F0FF' }]}>
                            <Award size={24} color="#7B61FF" />
                            <Text style={styles.achievementValue}>12</Text>
                            <Text style={styles.achievementLabel}>Badges</Text>
                        </View>
                        <View style={[styles.achievementCard, { backgroundColor: '#FFF5F5' }]}>
                            <Star size={24} color="#FF6B6B" />
                            <Text style={styles.achievementValue}>4.8</Text>
                            <Text style={styles.achievementLabel}>Rating</Text>
                        </View>
                        <View style={[styles.achievementCard, { backgroundColor: '#FFF8E6' }]}>
                            <Clock size={24} color="#FFA94D" />
                            <Text style={styles.achievementValue}>{stats.hoursFocused}h</Text>
                            <Text style={styles.achievementLabel}>Focused</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.menuSection}>
                    <Text style={styles.sectionTitle}>Quick Settings</Text>
                    {menuItems.map((item, index) => {
                        const handlePress = () => {
                            if (item.title === 'Settings') {
                                router.push('/settings');
                            }
                        };
                        return (
                        <TouchableOpacity key={index} style={styles.menuItem} onPress={handlePress}>
                            <View style={[styles.menuIcon, { backgroundColor: item.color + '20' }]}>
                                <item.icon size={20} color={item.color} />
                            </View>
                            <View style={styles.menuContent}>
                                <Text style={styles.menuTitle}>{item.title}</Text>
                                <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
                            </View>
                            <ChevronRight size={18} color="#ADB5BD" />
                        </TouchableOpacity>
                    )})}
                </View>

                <TouchableOpacity style={styles.logoutBtn}>
                    <LogOut size={20} color="#FF6B6B" />
                    <Text style={styles.logoutText}>Log Out</Text>
                </TouchableOpacity>

                <View style={styles.footer}>
                    <Text style={styles.footerText}>Kinetic Flow v1.0.0</Text>
                </View>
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
        paddingTop: 10,
        paddingBottom: 16,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: '700',
        color: '#1A1A2E',
    },
    editBtn: {
        width: 40,
        height: 40,
        backgroundColor: '#F3F0FF',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    profileCard: {
        backgroundColor: '#fff',
        marginHorizontal: 20,
        borderRadius: 24,
        padding: 24,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    avatarContainer: {
        position: 'relative',
        marginBottom: 12,
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        borderWidth: 3,
        borderColor: '#7B61FF',
    },
    statusBadge: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#69DB7C',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#fff',
    },
    userName: {
        fontSize: 22,
        fontWeight: '700',
        color: '#1A1A2E',
        marginBottom: 4,
    },
    userEmail: {
        fontSize: 14,
        color: '#868E96',
        marginBottom: 20,
    },
    statsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
    },
    statBox: {
        flex: 1,
        alignItems: 'center',
    },
    statDivider: {
        width: 1,
        height: 30,
        backgroundColor: '#E9ECEF',
    },
    statValue: {
        fontSize: 20,
        fontWeight: '700',
        color: '#1A1A2E',
    },
    statLabel: {
        fontSize: 12,
        color: '#868E96',
        marginTop: 2,
    },
    progressCard: {
        backgroundColor: '#fff',
        marginHorizontal: 20,
        marginTop: 16,
        borderRadius: 20,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    progressHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    progressTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1A1A2E',
        marginLeft: 8,
    },
    progressBar: {
        height: 8,
        backgroundColor: '#E9ECEF',
        borderRadius: 4,
        marginBottom: 12,
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#7B61FF',
        borderRadius: 4,
    },
    progressText: {
        fontSize: 13,
        color: '#868E96',
    },
    achievements: {
        marginTop: 24,
        paddingHorizontal: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1A1A2E',
        marginBottom: 16,
    },
    achievementsGrid: {
        flexDirection: 'row',
        gap: 12,
    },
    achievementCard: {
        flex: 1,
        borderRadius: 16,
        padding: 16,
        alignItems: 'center',
    },
    achievementValue: {
        fontSize: 20,
        fontWeight: '700',
        color: '#1A1A2E',
        marginTop: 8,
    },
    achievementLabel: {
        fontSize: 11,
        color: '#868E96',
        marginTop: 2,
    },
    menuSection: {
        marginTop: 24,
        paddingHorizontal: 20,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
        marginBottom: 8,
    },
    menuIcon: {
        width: 44,
        height: 44,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    menuContent: {
        flex: 1,
    },
    menuTitle: {
        fontSize: 15,
        fontWeight: '600',
        color: '#1A1A2E',
    },
    menuSubtitle: {
        fontSize: 12,
        color: '#868E96',
        marginTop: 2,
    },
    logoutBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginHorizontal: 20,
        marginTop: 24,
        padding: 16,
        backgroundColor: '#FFF5F5',
        borderRadius: 16,
    },
    logoutText: {
        fontSize: 15,
        fontWeight: '600',
        color: '#FF6B6B',
        marginLeft: 8,
    },
    footer: {
        alignItems: 'center',
        paddingVertical: 24,
    },
    footerText: {
        fontSize: 12,
        color: '#ADB5BD',
    },
});