import { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export default function FormScreen({ navigation }) {
  const [full_name, setName] = useState('');

  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20}}>
      <Text style={{fontSize: 30, marginBottom: 20, fontWeight: 'bold'}}>Student Registration</Text>

      <TextInput
        style={{borderWidth: 1, borderColor: 'black', width: '50%', padding: 10, marginBottom: 15, borderRadius: 5}}
        placeholder="student_id:"
      />

      <TextInput
        style={{borderWidth: 1, borderColor: 'black', width: '50%', padding: 10, marginBottom: 15, borderRadius: 5}}
        placeholder="full_name:"
        value={full_name}
        onChangeText={setName}
      />

      <TextInput
        style={{borderWidth: 1, borderColor: 'black', width: '50%', padding: 10, marginBottom: 15, borderRadius: 5}}
        placeholder="course:"
      />

      <TextInput
        style={{borderWidth: 1, borderColor: 'black', width: '50%', padding: 10, marginBottom: 15, borderRadius: 5}}
        placeholder="year_level:"
      />


      <TextInput
        style={{borderWidth: 1, borderColor: 'black', width: '50%', padding: 10, marginBottom: 15, borderRadius: 5}}
        placeholder="date_registered:"
      />


      <Button
        title="Submit"
        onPress={() => navigation.navigate('ConfirmationScreen', { 
          studentName: full_name, 
        })}
      />
    </View>
  );
}
