import React, {useState, useRef, useCallback} from 'react';
import {
  View,
  ScrollView,
  Alert,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Text,
} from 'react-native';


import {useContacts} from '../../utils/ContactContext';
import CustomInput from '../../components/common/CustomInput';
import {validateContact} from '../../data/contactsData';
import {Colors, Spacing, GlobalStyles} from '../../styles/globalStyles';

const AddContactScreen = ({navigation, route}) => {
  const {addContact, updateContact} = useContacts();
  const isEdit = route?.params?.contact;
  const existingContact = route?.params?.contact;

  const [formData, setFormData] = useState({
    firstName: existingContact?.firstName || '',
    lastName: existingContact?.lastName || '',
    email: existingContact?.email || '',
    phone: existingContact?.phone || '',
    company: existingContact?.company || '',
    notes: existingContact?.notes || '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Field refs for "next" focus
  const lastNameRef = useRef();
  const emailRef = useRef();
  const phoneRef = useRef();
  const companyRef = useRef();
  const notesRef = useRef();

  // Handle text input
  const handleFieldChange = (field, value) => {
    setFormData(prev => ({...prev, [field]: value}));
    if (errors[field]) setErrors(prev => ({...prev, [field]: null}));
  };

  // Validate & submit
  const handleSubmit = useCallback(async () => {
    const {isValid, errors: validationErrors} = validateContact(formData);

    if (!isValid) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    try {
      if (isEdit) {
        await updateContact(existingContact.id, formData);
        Alert.alert('Success', 'Contact updated successfully');
      } else {
        await addContact(formData);
        Alert.alert('Success', 'Contact added successfully');
      }
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to save contact.');
    } finally {
      setLoading(false);
    }
  }, [formData, isEdit, existingContact, addContact, updateContact, navigation]);

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView
          style={styles.scrollContainer}
          contentContainerStyle={styles.formContainer}
          keyboardShouldPersistTaps="handled">

          <CustomInput
            label="First Name"
            value={formData.firstName}
            onChangeText={v => handleFieldChange('firstName', v)}
            error={errors.firstName}
            leftIcon="person"
            returnKeyType="next"
            onSubmitEditing={() => lastNameRef.current?.focus()}
            blurOnSubmit={false}
          />

          <CustomInput
            ref={lastNameRef}
            label="Last Name"
            value={formData.lastName}
            onChangeText={v => handleFieldChange('lastName', v)}
            error={errors.lastName}
            leftIcon="person-outline"
            returnKeyType="next"
            onSubmitEditing={() => emailRef.current?.focus()}
            blurOnSubmit={false}
          />

          <CustomInput
            ref={emailRef}
            label="Email"
            value={formData.email}
            onChangeText={v => handleFieldChange('email', v)}
            error={errors.email}
            leftIcon="email"
            keyboardType="email-address"
            autoCapitalize="none"
            returnKeyType="next"
            onSubmitEditing={() => phoneRef.current?.focus()}
            blurOnSubmit={false}
          />

          <CustomInput
            ref={phoneRef}
            label="Phone"
            value={formData.phone}
            onChangeText={v => handleFieldChange('phone', v)}
            error={errors.phone}
            leftIcon="phone"
            keyboardType="phone-pad"
            returnKeyType="next"
            onSubmitEditing={() => companyRef.current?.focus()}
            blurOnSubmit={false}
          />

          <CustomInput
            ref={companyRef}
            label="Company"
            value={formData.company}
            onChangeText={v => handleFieldChange('company', v)}
            leftIcon="business"
            returnKeyType="next"
            onSubmitEditing={() => notesRef.current?.focus()}
            blurOnSubmit={false}
          />

          <CustomInput
            ref={notesRef}
            label="Notes"
            value={formData.notes}
            onChangeText={v => handleFieldChange('notes', v)}
            leftIcon="notes"
            multiline
            numberOfLines={4}
            returnKeyType="done"
          />
        </ScrollView>

        {/* Submit Button */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[GlobalStyles.button, loading && {opacity: 0.6}]}
            onPress={handleSubmit}
            disabled={loading}>
            <Text style={GlobalStyles.buttonText}>
              {isEdit ? 'Update Contact' : 'Add Contact'}
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {...GlobalStyles.container},
  keyboardContainer: {flex: 1},
  scrollContainer: {flex: 1},
  formContainer: {
    padding: Spacing.md,
    paddingBottom: Spacing.xl,
  },
  buttonContainer: {
    padding: Spacing.md,
    backgroundColor: Colors.surface,
    elevation: 4,
  },
});

export default AddContactScreen;
