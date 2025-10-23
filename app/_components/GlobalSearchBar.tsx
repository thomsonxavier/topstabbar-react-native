import { StyleSheet, TextInput, View } from "react-native";
import Icon from 'react-native-vector-icons/Ionicons';

function GlobalSearchBar() {
  return (
    <View style={styles.searchContainer}>
      <Icon name="search" size={20} color="#64748B" style={styles.searchIcon} />
      <TextInput    
        style={styles.searchInput}
        placeholder="Search gyms, trainers..."
        placeholderTextColor="#64748B"
      />
    </View>
  );
}   

export default GlobalSearchBar;



const styles = StyleSheet.create({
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
});
