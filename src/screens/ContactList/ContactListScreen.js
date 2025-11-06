import React, {useState, useCallback, useMemo} from 'react';
import {
  View,
  FlatList,
  Text,
  RefreshControl,
  Alert,
  Linking,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useContacts} from '../../utils/ContactContext';
import ContactListItem from '../../components/common/ContactListItem';
import CustomInput from '../../components/common/CustomInput';
import {searchContacts} from '../../data/contactsData';
import {Colors, Fonts, Spacing, GlobalStyles} from '../../styles/globalStyles';

const ContactListScreen = ({navigation}) => {
  const {contacts, loading, toggleFavorite, refreshContacts} = useContacts();
  const [searchTerm, setSearchTerm] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [sortBy, setSortBy] = useState('name'); // name | company | recent

  // Filter + sort contacts
  const displayContacts = useMemo(() => {
    let filtered = searchContacts(contacts, searchTerm);
    filtered.sort((a, b) => {
      if (sortBy === 'name') {
        return `${a.firstName} ${a.lastName}`
          .toLowerCase()
          .localeCompare(`${b.firstName} ${b.lastName}`.toLowerCase());
      } else if (sortBy === 'company') {
        return (a.company || '').localeCompare(b.company || '');
      } else if (sortBy === 'recent') {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }
      return 0;
    });
    // favorites first
    return filtered.sort((a, b) =>
      a.favorite === b.favorite ? 0 : a.favorite ? -1 : 1,
    );
  }, [contacts, searchTerm, sortBy]);

  // Pull to refresh
  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    await refreshContacts();
    setRefreshing(false);
  }, [refreshContacts]);

  // Actions
  const handleContactPress = (contact) =>
    navigation.navigate('ContactDetails', {contactId: contact.id});

  const handleFavoritePress = async (contactId) => {
    await toggleFavorite(contactId);
  };

  const handleCallPress = (phone) => {
    const url = `tel:${phone}`;
    Linking.canOpenURL(url).then((ok) =>
      ok ? Linking.openURL(url) : Alert.alert('Error', 'Phone not supported'),
    );
  };

  const handleMessagePress = (phone) => {
    const url = `sms:${phone}`;
    Linking.canOpenURL(url).then((ok) =>
      ok ? Linking.openURL(url) : Alert.alert('Error', 'SMS not supported'),
    );
  };

  // Empty state
  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Icon name="contacts" size={80} color={Colors.text.secondary} />
      <Text style={styles.emptyTitle}>No Contacts Found</Text>
      <Text style={styles.emptyText}>
        {searchTerm
          ? `No contacts match "${searchTerm}"`
          : 'Add your first contact to get started'}
      </Text>
    </View>
  );

  // Render list item
  const renderItem = ({item}) => (
    <ContactListItem
      contact={item}
      onPress={handleContactPress}
      onFavoritePress={handleFavoritePress}
      onCallPress={handleCallPress}
      onMessagePress={handleMessagePress}
    />
  );

  if (loading) {
    return (
      <View style={[GlobalStyles.centered, {flex: 1}]}>
        <Text style={{color: Colors.text.secondary}}>Loading...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Search bar */}
      <View style={styles.searchContainer}>
        <CustomInput
          label="Search contacts"
          value={searchTerm}
          onChangeText={setSearchTerm}
          leftIcon="search"
          rightIcon={searchTerm ? 'clear' : null}
          onRightIconPress={() => setSearchTerm('')}
        />
      </View>

      {/* Contact count */}
      <View style={styles.statsContainer}>
        <Text style={styles.statsText}>
          {displayContacts.length} contact
          {displayContacts.length !== 1 ? 's' : ''}
        </Text>
      </View>

      {/* Contact list */}
      <FlatList
        data={displayContacts}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={renderEmpty}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={[Colors.primary]}
          />
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.listContainer,
          displayContacts.length === 0 && styles.emptyListContainer,
        ]}
        getItemLayout={(_, i) => ({length: 90, offset: 90 * i, index: i})}
        removeClippedSubviews
      />

      {/* Floating Add Button */}
      <TouchableOpacity
        style={styles.floatingButton}
        onPress={() => navigation.navigate('AddContact')}>
        <Icon name="add" size={24} color={Colors.text.light} />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {...GlobalStyles.container},
  searchContainer: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
    backgroundColor: Colors.surface,
    elevation: 2,
  },
  statsContainer: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  statsText: {fontSize: Fonts.small, color: Colors.text.secondary},
  listContainer: {paddingBottom: 80},
  emptyListContainer: {flexGrow: 1, justifyContent: 'center'},
  emptyContainer: {...GlobalStyles.centered, paddingHorizontal: Spacing.xl},
  emptyTitle: {
    fontSize: Fonts.large,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
  },
  emptyText: {
    fontSize: Fonts.medium,
    color: Colors.text.secondary,
    textAlign: 'center',
  },
  floatingButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary,
    ...GlobalStyles.centered,
    elevation: 6,
  },
});

export default ContactListScreen;
