import { router } from 'expo-router';
import {
    ArrowLeft,
    Bell,
    ChevronRight,
    HelpCircle,
    Info,
    Lock,
    Palette,
    Shield,
    User
} from 'lucide-react-native';
import React from 'react';
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SettingsScreen() {
  const menuItems = [
    {
      section: 'Akun',
      description: 'Manage your profile and account preferences',
      items: [
        { icon: User, label: 'Informasi Profil', color: '#7B61FF', route: '/edit-profile' },
        { icon: Lock, label: 'Keamanan', color: '#FF6B6B', route: '/security-center' },
      ]
    },
    {
      section: 'Tampilan',
      description: 'Customize your interface',
      items: [
        { icon: Palette, label: 'Tema Aplikasi', color: '#4ECDC4', value: 'System Default', hasPreview: true },
        { icon: Bell, label: 'Notifikasi', color: '#FFA94D', value: 'Aktif' },
      ]
    },
    {
      section: 'Dukungan',
      items: [
        { icon: HelpCircle, label: 'Pusat Bantuan', color: '#69DB7C' },
        { icon: Shield, label: 'Kebijakan Privasi', color: '#7B61FF' },
        { icon: Info, label: 'Tentang Aplikasi', color: '#868E96', value: 'v2.4.0' },
      ]
    }
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <ArrowLeft size={24} color="#1A1A2E" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <Text style={styles.heroTitle}>PERSONALIZE WORKSPACE</Text>
          <Text style={styles.heroSubtitle}>
            Define your creative environment, manage your data, security, and preferences, and discover more about Kinetic Flow.
          </Text>
        </View>

        {/* Menu Sections */}
        {menuItems.map((section, sectionIndex) => (
          <View key={section.section} style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{section.section}</Text>
              {section.description && (
                <Text style={styles.sectionDescription}>{section.description}</Text>
              )}
            </View>

            {section.items.map((item, itemIndex) => {
              const menuItem = item as { icon: any; label: string; color: string; route?: string; value?: string; hasPreview?: boolean };
              return (
              <TouchableOpacity 
                key={menuItem.label} 
                style={[
                  styles.menuItem,
                  itemIndex === section.items.length - 1 && styles.menuItemLast
                ]}
                onPress={() => menuItem.route && router.push(menuItem.route as any)}
              >
                <View style={styles.menuLeft}>
                  <View style={[styles.iconContainer, { backgroundColor: menuItem.color + '15' }]}>
                    <menuItem.icon size={20} color={menuItem.color} />
                  </View>
                  <Text style={styles.menuLabel}>{menuItem.label}</Text>
                </View>
                <View style={styles.menuRight}>
                  {menuItem.value && <Text style={styles.menuValue}>{menuItem.value}</Text>}
                  {menuItem.hasPreview && (
                    <View style={styles.previewBox}>
                      <Image
                        source={{ uri: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=100' }}
                        style={styles.previewImage}
                      />
                    </View>
                  )}
                  <ChevronRight size={20} color="#ADB5BD" />
                </View>
              </TouchableOpacity>
            )})}
          </View>
        ))}

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>KINETIC FLOW</Text>
          <Text style={styles.footerSubtext}>Productivity, Reimagined.</Text>
          <View style={styles.footerLinks}>
            <Text style={styles.footerLink}>Privacy</Text>
            <Text style={styles.dot}>•</Text>
            <Text style={styles.footerLink}>Terms</Text>
            <Text style={styles.dot}>•</Text>
            <Text style={styles.footerLink}>Support</Text>
          </View>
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
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A2E',
  },
  content: {
    flex: 1,
  },
  heroSection: {
    backgroundColor: '#fff',
    padding: 24,
    marginBottom: 12,
  },
  heroTitle: {
    fontSize: 11,
    fontWeight: '800',
    color: '#ADB5BD',
    letterSpacing: 2,
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 14,
    color: '#868E96',
    lineHeight: 22,
  },
  section: {
    backgroundColor: '#fff',
    marginBottom: 12,
    paddingHorizontal: 20,
  },
  sectionHeader: {
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F3F5',
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1A1A2E',
    letterSpacing: 1,
    marginBottom: 4,
  },
  sectionDescription: {
    fontSize: 13,
    color: '#868E96',
    lineHeight: 18,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F3F5',
  },
  menuItemLast: {
    borderBottomWidth: 0,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  menuLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A2E',
  },
  menuRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuValue: {
    fontSize: 13,
    color: '#868E96',
    marginRight: 8,
  },
  previewBox: {
    width: 60,
    height: 40,
    borderRadius: 8,
    overflow: 'hidden',
    marginRight: 8,
    backgroundColor: '#F1F3F5',
  },
  previewImage: {
    width: 60,
    height: 40,
    borderRadius: 8,
  },
  footer: {
    padding: 24,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40,
  },
  footerText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#ADB5BD',
    letterSpacing: 2,
    marginBottom: 4,
  },
  footerSubtext: {
    fontSize: 13,
    color: '#868E96',
    marginBottom: 12,
  },
  footerLinks: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerLink: {
    fontSize: 12,
    color: '#ADB5BD',
  },
  dot: {
    fontSize: 12,
    color: '#ADB5BD',
    marginHorizontal: 8,
  },
});