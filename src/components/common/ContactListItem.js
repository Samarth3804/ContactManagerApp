import React, {memo} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {Colors, Fonts, Spacing, GlobalStyles} from '../../styles/globalStyles';
import {formatContactName} from '../../data/contactsData';

const ContactListItem = memo(({contact, onPress, onFavoritePress, onCallPress, onMessagePress}) => {
  const fullName = formatContactName(contact);
  const initials = `${contact.firstName[0]}${contact.lastName[0]}`.toUpperCase();

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress(contact)}>
      <View style={styles.avatarContainer}>
        {contact.avatar ? (
          <Image source={{uri: contact.avatar}} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.avatarPlaceholder]}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>
        )}
        {contact.favorite && (
          <View style={styles.favoriteIndicator}>
            <Icon name="star" size={12} color={Colors.secondary} />
          </View>
        )}
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.name}>{fullName}</Text>
        <Text style={styles.company}>{contact.company || 'No company'}</Text>
        <Text style={styles.phone}>{contact.phone}</Text>
      </View>

      <View style={styles.actionsContainer}>
        <TouchableOpacity onPress={() => onFavoritePress(contact.id)}>
          <Icon
            name={contact.favorite ? 'star' : 'star-border'}
            size={20}
            color={contact.favorite ? Colors.secondary : Colors.text.secondary}
          />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => onCallPress(contact.phone)}>
          <Icon name="phone" size={20} color={Colors.primary} />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => onMessagePress(contact.phone)}>
          <Icon name="message" size={20} color={Colors.primary} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  container: {
    ...GlobalStyles.card,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
  },
  avatarContainer: {
    position: 'relative',
    marginRight: Spacing.md,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  avatarPlaceholder: {
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: Colors.text.light,
    fontSize: Fonts.medium,
    fontWeight: 'bold',
  },
  favoriteIndicator: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: Colors.surface,
    borderRadius: 10,
    padding: 2,
  },
  infoContainer: {
    flex: 1,
    marginRight: Spacing.sm,
  },
  name: {
    fontSize: Fonts.medium,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: 2,
  },
  company: {
    fontSize: Fonts.small,
    color: Colors.text.secondary,
    marginBottom: 2,
  },
  phone: {
    fontSize: Fonts.small,
    color: Colors.text.secondary,
  },
  actionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default ContactListItem;
