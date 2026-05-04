import { router } from 'expo-router';
import {
    ArrowLeft,
    ChevronRight,
    Eye,
    EyeOff,
    Lock,
    LogOut,
    Monitor,
    Shield,
    Smartphone,
    Trash2,
    UserX
} from 'lucide-react-native';
import React, { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SecurityCenterScreen() {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);

  const devices = [
    { name: 'MacBook Pro', location: 'Jakarta, Indonesia', type: 'laptop', active: true },
    { name: 'iPhone 15 Pro', location: 'Active now', type: 'mobile', active: true },
    { name: 'iPad Pro 12.9"', location: 'Surabaya, Indonesia', type: 'tablet', active: false },
  ];

  const securityLog = [
    { action: 'Password changed', date: '2 days ago', icon: Lock },
    { action: 'New device logged in', date: '5 days ago', icon: Smartphone },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <ArrowLeft size={24} color="#1A1A2E" />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Pusat Keamanan</Text>
          <Text style={styles.headerSubtitle}>Security Center</Text>
        </View>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <View style={styles.heroSection}>
          <Text style={styles.heroTitle}>
            Kelola keamanan akun Anda, perangkat yang terhubung, dan preferensi privasi untuk melindungi data penting Anda.
          </Text>
        </View>

        {/* Password Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Lock size={20} color="#7B61FF" />
            <Text style={styles.sectionTitle}>Ubah Kata Sandi</Text>
          </View>
          <Text style={styles.sectionSubtitle}>
            Update your password regularly to keep your account secure. Use a strong, unique password.
          </Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Password Sekarang</Text>
            <View style={styles.passwordInput}>
              <TextInput
                style={styles.input}
                value={currentPassword}
                onChangeText={setCurrentPassword}
                secureTextEntry={!showCurrent}
                placeholder="••••••••"
                placeholderTextColor="#ADB5BD"
              />
              <TouchableOpacity onPress={() => setShowCurrent(!showCurrent)}>
                {showCurrent ? <Eye size={20} color="#868E96" /> : <EyeOff size={20} color="#868E96" />}
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Password Baru</Text>
            <View style={styles.passwordInput}>
              <TextInput
                style={styles.input}
                value={newPassword}
                onChangeText={setNewPassword}
                secureTextEntry={!showNew}
                placeholder="••••••••"
                placeholderTextColor="#ADB5BD"
              />
              <TouchableOpacity onPress={() => setShowNew(!showNew)}>
                {showNew ? <Eye size={20} color="#868E96" /> : <EyeOff size={20} color="#868E96" />}
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity style={styles.updateButton}>
            <Text style={styles.updateButtonText}>Perbarui Sekarang →</Text>
          </TouchableOpacity>
        </View>

        {/* 2FA Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Shield size={20} color="#7B61FF" />
            <Text style={styles.sectionTitle}>Otentikasi Dua Faktor (2FA)</Text>
            <Switch
              value={twoFactorEnabled}
              onValueChange={setTwoFactorEnabled}
              trackColor={{ false: '#DEE2E6', true: '#7B61FF' }}
              thumbColor="#fff"
            />
          </View>
          <Text style={styles.sectionSubtitle}>
            Add an extra layer of security to your account by requiring a verification code in addition to your password.
          </Text>

          {twoFactorEnabled && (
            <View style={styles.methodList}>
              <TouchableOpacity style={styles.methodItem}>
                <View style={styles.methodLeft}>
                  <View style={[styles.methodIcon, { backgroundColor: '#E3F2FD' }]}>
                    <Smartphone size={18} color="#1976D2" />
                  </View>
                  <View>
                    <Text style={styles.methodTitle}>Aplikasi Autentikasi</Text>
                    <Text style={styles.methodDesc}>Google Authenticator, Authy, etc.</Text>
                  </View>
                </View>
                <View style={styles.activeBadge}>
                  <Text style={styles.activeText}>Aktif</Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity style={styles.methodItem}>
                <View style={styles.methodLeft}>
                  <View style={[styles.methodIcon, { backgroundColor: '#E8F5E9' }]}>
                    <Smartphone size={18} color="#388E3C" />
                  </View>
                  <View>
                    <Text style={styles.methodTitle}>SMS / WhatsApp</Text>
                    <Text style={styles.methodDesc}>+62 812-****-5678</Text>
                  </View>
                </View>
                <ChevronRight size={20} color="#ADB5BD" />
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Devices Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Monitor size={20} color="#7B61FF" />
            <Text style={styles.sectionTitle}>Perangkat Terhubung</Text>
          </View>
          <Text style={styles.sectionSubtitle}>
            Manage devices that are currently logged into your account. Revoke access for devices you don&apos;t recognize.
          </Text>

          {devices.map((device, index) => (
            <View key={device.name} style={styles.deviceItem}>
              <View style={styles.deviceLeft}>
                <View style={[
                  styles.deviceIcon, 
                  { backgroundColor: device.active ? '#E8F5E9' : '#FFF3E0' }
                ]}>
                  {device.type === 'laptop' ? (
                    <Monitor size={18} color={device.active ? '#388E3C' : '#F57C00'} />
                  ) : device.type === 'mobile' ? (
                    <Smartphone size={18} color={device.active ? '#388E3C' : '#F57C00'} />
                  ) : (
                    <Monitor size={18} color={device.active ? '#388E3C' : '#F57C00'} />
                  )}
                </View>
                <View>
                  <Text style={styles.deviceName}>{device.name}</Text>
                  <Text style={[
                    styles.deviceLocation,
                    device.active && styles.deviceActive
                  ]}>{device.location}</Text>
                </View>
              </View>
              <TouchableOpacity style={styles.revokeButton}>
                <Text style={styles.revokeText}>Cabut Akses</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Security Log */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Shield size={20} color="#7B61FF" />
            <Text style={styles.sectionTitle}>Log Keamanan</Text>
          </View>
          
          {securityLog.map((log, index) => (
            <View key={index} style={styles.logItem}>
              <View style={styles.logIcon}>
                <log.icon size={16} color="#868E96" />
              </View>
              <View style={styles.logContent}>
                <Text style={styles.logAction}>{log.action}</Text>
                <Text style={styles.logDate}>{log.date}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Account Actions */}
        <View style={styles.dangerSection}>
          <TouchableOpacity style={styles.dangerItem}>
            <LogOut size={20} color="#DC3545" />
            <Text style={styles.dangerText}>Keluar dari Semua Perangkat</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.dangerItem}>
            <Trash2 size={20} color="#DC3545" />
            <Text style={styles.dangerText}>Hapus Semua Data</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.dangerItem}>
            <UserX size={20} color="#DC3545" />
            <Text style={styles.dangerText}>Nonaktifkan Akun</Text>
          </TouchableOpacity>
        </View>

        {/* Footer Actions */}
        <View style={styles.footerActions}>
          <TouchableOpacity style={styles.cancelButton}>
            <Text style={styles.cancelText}>Batal Perubahan</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.saveButton}>
            <Text style={styles.saveButtonText}>Simpan Perubahan</Text>
          </TouchableOpacity>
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
  },
  heroSection: {
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 12,
  },
  heroTitle: {
    fontSize: 14,
    color: '#868E96',
    lineHeight: 22,
  },
  section: {
    backgroundColor: '#fff',
    marginBottom: 12,
    padding: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  sectionTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A2E',
  },
  sectionSubtitle: {
    fontSize: 13,
    color: '#868E96',
    lineHeight: 20,
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#495057',
    marginBottom: 8,
  },
  passwordInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#E9ECEF',
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 15,
    color: '#1A1A2E',
  },
  updateButton: {
    marginTop: 8,
  },
  updateButtonText: {
    color: '#7B61FF',
    fontWeight: '600',
    fontSize: 14,
  },
  methodList: {
    marginTop: 8,
  },
  methodItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F3F5',
  },
  methodLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  methodIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  methodTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A2E',
  },
  methodDesc: {
    fontSize: 13,
    color: '#868E96',
    marginTop: 2,
  },
  activeBadge: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  activeText: {
    color: '#388E3C',
    fontSize: 12,
    fontWeight: '600',
  },
  deviceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F3F5',
  },
  deviceLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  deviceIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  deviceName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A2E',
  },
  deviceLocation: {
    fontSize: 13,
    color: '#868E96',
    marginTop: 2,
  },
  deviceActive: {
    color: '#388E3C',
  },
  revokeButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#FFEBEE',
    borderRadius: 8,
  },
  revokeText: {
    color: '#DC3545',
    fontSize: 12,
    fontWeight: '600',
  },
  logItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F3F5',
  },
  logIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#F8F9FA',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  logContent: {
    flex: 1,
  },
  logAction: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A2E',
  },
  logDate: {
    fontSize: 12,
    color: '#868E96',
    marginTop: 2,
  },
  dangerSection: {
    backgroundColor: '#fff',
    marginBottom: 12,
    paddingHorizontal: 20,
  },
  dangerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F3F5',
    gap: 12,
  },
  dangerText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#DC3545',
  },
  footerActions: {
    flexDirection: 'row',
    padding: 20,
    gap: 12,
    marginBottom: 30,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    backgroundColor: '#F1F3F5',
    alignItems: 'center',
  },
  cancelText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#495057',
  },
  saveButton: {
    flex: 2,
    paddingVertical: 16,
    borderRadius: 12,
    backgroundColor: '#1976D2',
    alignItems: 'center',
  },
  saveButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#fff',
  },
});