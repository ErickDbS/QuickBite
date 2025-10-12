import { StatusBar } from 'expo-status-bar';
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import "../../global.css"

export default function Login({ navigation }: any) {
  return (

    <ScrollView className="flex-1 bg-gray-300">
        <View className="pt-20 px-10">
            <Text className="text-2xl font-bold text-green-600 text-center mb-8">
            Iniciar Sesion
            </Text>
            
            <View className="w-full max-w-md mx-auto">
            <Text className='font-bold text-lg mb-1'>Correo Electronico</Text>
            <TextInput 
                className='border-2 rounded-xl p-3 w-full mb-4'
                keyboardType='email-address'
                autoCapitalize='none'
                placeholder='correo@gmail.com'
            />
            
            <Text className='font-bold text-lg mb-1'>Contraseña</Text>
            <TextInput
                className='border-2 rounded-xl p-3 w-full mb-6'
                secureTextEntry={true}
                placeholder='********'
            />
            
            <TouchableOpacity className='bg-green-600 rounded-2xl p-4 w-[50%] justify-center items-center mx-auto'>
                <Text className="text-lg font-bold text-white">INGRESAR</Text>
            </TouchableOpacity>
            
            <View className='flex-row justify-center mt-4'>
                <Text className='text-md'>¿Aun no tienes una cuenta?</Text>
                <TouchableOpacity onPress={() => navigation.navigate("Register")}>
                    <Text className='text-md text-green-600 font-bold'> Registrate aqui</Text>
                </TouchableOpacity>
            </View>
            </View>
        </View>
        <StatusBar style="auto" /> 
    </ScrollView>
  );
}
 