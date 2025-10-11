import { StatusBar } from 'expo-status-bar';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import "./global.css"

export default function App() {
  return (
    <View className="flex-1 justify-center items-center bg-gray-300">
      <Text className="text-2xl font-bold text-green-600 w-1/2 text-center">
        Iniciar Sesion
      </Text>
      <Text className='font-bold text-lg text-start w-1/2 py-2'>Email</Text>
      <TextInput className='border-2 border-green-600 rounded-xl p-1 w-1/2' 
        keyboardType='email-address'
        autoCapitalize='none'
        placeholder='correo@gamil.com'/>
      <Text className='font-bold text-lg text-start w-1/2 py-2'>Password</Text>
      <TextInput className='border-2 border-green-600 rounded-xl p-1 w-1/2' 
        secureTextEntry={true}
      />
      <TouchableOpacity className='bg-green-600 rounded-2xl justify-center p-1 w-1/2 mt-5'>
        <Text className="text-xl text-black font-bold text-center">Ingresar</Text>
      </TouchableOpacity>
      <StatusBar style="auto" /> 
    </View>
  );
}
 