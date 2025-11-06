import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {ContactProvider} from './src/utils/ContactContext';
import ContactListScreen from './src/screens/ContactList/ContactListScreen';
import AddContactScreen from './src/screens/AddContact/AddContactScreen';
import {Colors} from './src/styles/globalStyles';
import {TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const Stack = createNativeStackNavigator();

const App = () => {
  return (
    <ContactProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="ContactList"
          screenOptions={{
            headerStyle: {backgroundColor: Colors.primary},
            headerTintColor: Colors.text.light,
            headerTitleStyle: {fontWeight: 'bold'},
          }}>

          <Stack.Screen
            name="ContactList"
            component={ContactListScreen}
            options={({navigation}) => ({
              title: 'My Contacts',
              headerRight: () => (
                <TouchableOpacity
                  onPress={() => navigation.navigate('AddContact')}>
                  <Icon name="add" size={26} color={Colors.text.light} />
                </TouchableOpacity>
              ),
            })}
          />

          <Stack.Screen
            name="AddContact"
            component={AddContactScreen}
            options={({route}) => ({
              title: route.params?.contact
                ? 'Edit Contact'
                : 'Add New Contact',
            })}
          />

        </Stack.Navigator>
      </NavigationContainer>
    </ContactProvider>
  );
};

export default App;
