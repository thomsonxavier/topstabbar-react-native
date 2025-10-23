import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';





function GlobalHeader({ userName = "Katty", location = "Coimbatore, India" }) {
  return (
    <View style={styles.header}>
      <View style={styles.headerLeft}>
        {/* Profile Avatar */}
        <TouchableOpacity style={styles.avatar}>
          <Icon name="person-outline" size={28} color="#FFFFFF" />
        </TouchableOpacity>
        
        {/* Welcome Text and Location */}
        <View style={styles.headerTextContainer}>
          <Text style={styles.welcomeText}>Welcome {userName}!</Text>
          <View style={styles.locationContainer}>
            <Icon name="location" size={16} color="#3B82F6" />
            <Text style={styles.locationText}>{location}</Text>
          </View>
        </View>
      </View>

      {/* Right Icons */}
      <View style={styles.headerRight}>
        <TouchableOpacity style={styles.iconButton}>
          <Icon name="heart-outline" size={24} color="#94A3B8" />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.iconButton}>
          <Icon name="notifications-outline" size={24} color="#94A3B8" />
          <View style={styles.notificationDot} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default GlobalHeader;



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A1628',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#0F172A',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTextContainer: {
    marginLeft: 12,
  },
  welcomeText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#F1F5F9',
    marginBottom: 2,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontSize: 14,
    color: '#94A3B8',
    marginLeft: 4,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
    position: 'relative',
  },
  notificationDot: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#3B82F6',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    marginHorizontal: 20,
    marginVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 12,
    height: 50,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#F1F5F9',
  },
  tabContainer: {
    flex: 1,
  },
  tabScreen: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  tabContent: {
    padding: 20,
    alignItems: 'center',
  },
  tabText: {
    fontSize: 20,
    color: '#F1F5F9',
    fontWeight: '700',
    marginBottom: 8,
  },
  descText: {
    fontSize: 14,
    color: '#94A3B8',
  },
});