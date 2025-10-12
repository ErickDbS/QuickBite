import { StatusBar } from 'expo-status-bar';
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import "../../global.css"
import * as Yup from 'yup'
import { Formik } from 'formik';
import { useState } from 'react';

export default function Register({ navigation }: any) {
  const goToLogin = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }]
    })
  }

  const handleNextStep = () => {
    setStep(2)
  }

  const [step, setStep] = useState(1)

  const registerSchema = Yup.object().shape({
    nombre: Yup.string().required("El nombre es requerido"),
    apellidoPaterno: Yup.string().required("El apellido paterno es requerido"),
    apellidoMaterno: Yup.string().required("El apellido materno es requerido"),
    email: Yup.string().email("El correo es invalido").required("El correo es requerido"),
    password: Yup.string().min(6, "La contraseña debe tener al menos 6 caracteres").required("La contraseña es requerida"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref('password')], 'Las contraseñas no coinciden')
      .required("La confirmacion de contraseña es requerida")
  })

  const registrationNextStep = Yup.object().shape({
    userName: Yup.string().required("El nombre de usuario es requerido"),
    userIdentifier: Yup.string().required("El identificador es requerido")
  })

  const handleRegister = (values: any) => {
    console.log('Registro:', values);
    navigation.reset({
      index: 0,
      routes: [{ name: 'Home' }]
    })
  }
  
  return (
    <ScrollView className="flex-1 bg-gray-300">
     {step === 1 ? (
      <View className="pt-20 px-10">
        <Text className="text-2xl font-bold text-green-600 text-center mb-8">
          Unete a QuickBite
        </Text>
        
        <Formik
          initialValues={{
            nombre: '',
            apellidoPaterno: '',
            apellidoMaterno: '',
            email: '',
            password: '',
            confirmPassword: ''
          }}
          validationSchema={registerSchema}
          onSubmit={handleRegister}
        >
          {({ handleChange, handleBlur, handleSubmit, values, errors, touched, validateForm, setTouched }) => (
            <View className="w-full max-w-md mx-auto">
              <Text className='font-bold text-lg mb-1'>Nombre</Text>
              <TextInput
                className='border-2 rounded-xl p-3 w-full mb-1'
                placeholder='Mi nombre'
                onChangeText={handleChange('nombre')}
                onBlur={handleBlur('nombre')}
                value={values.nombre}
              />
              {errors.nombre && touched.nombre && (
                <Text className='text-red-600 mb-3'>{errors.nombre}</Text>
              )}

              <Text className='font-bold text-lg mb-1 mt-3'>Apellido Paterno</Text>
              <TextInput
                className='border-2 rounded-xl p-3 w-full mb-1'
                placeholder='Mi apellido'
                onChangeText={handleChange('apellidoPaterno')}
                onBlur={handleBlur('apellidoPaterno')}
                value={values.apellidoPaterno}
              />
              {errors.apellidoPaterno && touched.apellidoPaterno && (
                <Text className='text-red-600 mb-3'>{errors.apellidoPaterno}</Text>
              )}

              <Text className='font-bold text-lg mb-1 mt-3'>Apellido Materno</Text>
              <TextInput
                className='border-2 rounded-xl p-3 w-full mb-1'
                placeholder='Mi apellido'
                onChangeText={handleChange('apellidoMaterno')}
                onBlur={handleBlur('apellidoMaterno')}
                value={values.apellidoMaterno}
              />
              {errors.apellidoMaterno && touched.apellidoMaterno && (
                <Text className='text-red-600 mb-3'>{errors.apellidoMaterno}</Text>
              )}
              
              <Text className='font-bold text-lg mb-1 mt-3'>Correo Electronico</Text>
              <TextInput 
                className='border-2 rounded-xl p-3 w-full mb-1'
                keyboardType='email-address'
                autoCapitalize='none'
                placeholder='correo@gmail.com'
                onChangeText={handleChange('email')}
                onBlur={handleBlur('email')}
                value={values.email}
              />
              {errors.email && touched.email && (
                <Text className='text-red-600 mb-3'>{errors.email}</Text>
              )}
              
              <Text className='font-bold text-lg mb-1 mt-3'>Contraseña</Text>
              <TextInput
                className='border-2 rounded-xl p-3 w-full mb-1'
                secureTextEntry={true}
                placeholder='********'
                onChangeText={handleChange('password')}
                onBlur={handleBlur('password')}
                value={values.password}
              />
              {errors.password && touched.password && (
                <Text className='text-red-600 mb-3'>{errors.password}</Text>
              )}

              <Text className='font-bold text-lg mb-1 mt-3'>Confirmar contraseña</Text>
              <TextInput
                className='border-2 rounded-xl p-3 w-full mb-1'
                secureTextEntry={true}
                placeholder='********'
                onChangeText={handleChange('confirmPassword')}
                onBlur={handleBlur('confirmPassword')}
                value={values.confirmPassword}
              />
              {errors.confirmPassword && touched.confirmPassword && (
                <Text className='text-red-600 mb-3'>{errors.confirmPassword}</Text>
              )}
              
              <TouchableOpacity 
                className='bg-green-600 rounded-2xl p-4 w-[50%] justify-center items-center mx-auto mt-4'
                onPress={async () => {
                  const validationErrors = await validateForm();
                  if (Object.keys(validationErrors).length === 0) {
                    handleNextStep();
                  } else {
                    setTouched({
                      nombre: true,
                      apellidoPaterno: true,
                      apellidoMaterno: true,
                      email: true,
                      password: true,
                      confirmPassword: true
                    });
                  }
                }}
              >
                <Text className="text-lg font-bold text-white">CONTINUAR</Text>
              </TouchableOpacity>
              
              <View className='flex-row justify-center mt-4'>
                <Text className='text-md'>¿Ya tienes una cuenta?</Text>
                <TouchableOpacity onPress={goToLogin}>
                  <Text className='text-md text-green-600 font-bold'> Inicia Sesion aqui</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </Formik>
      </View>
      ) : (
        <>
            <ScrollView className="flex-1 bg-gray-300">

                <Formik
                    initialValues={{
                        userName: "",
                        userIdentifier: ""
                    }}
                    validationSchema={registrationNextStep}
                    onSubmit={handleRegister}
                >
                    {({ values, errors, touched, handleChange, handleBlur, handleSubmit }) => (
                        <View className="pt-20 px-10">
                        <Text className='text-2xl font-bold text-green-600 text-center mb-8'>Ya casi terminamos</Text>

                        <Text className='font-bold text-md mb-3'>Nombre de usuario</Text>
                        <TextInput 
                            className='border-2 rounded-xl p-3 w-full mb-3'
                            placeholder='Nombre de usuario'
                            onChangeText={handleChange('userName')}
                            onBlur={handleBlur('userName')}
                            value={values.userName}
                        />

                        {errors.userName && touched.userName && (
                            <Text className='text-red-600 mb-3'>{errors.userName}</Text>
                        )}

                        <Text className='font-bold text-md mb-3'>Elige tu identificador</Text>
                        <TextInput 
                            className='border-2 rounded-xl p-3 w-full mb-3'
                            placeholder='@MiIndentificador'
                            onChangeText={handleChange('userIdentifier')}
                            onBlur={handleBlur('userIdentifier')}
                            value={values.userIdentifier}
                        />

                        {errors.userIdentifier && touched.userIdentifier && (
                            <Text className='text-red-600 mb-3'>{errors.userIdentifier}</Text>
                        )}

                        <TouchableOpacity 
                            className='bg-green-600 rounded-2xl p-4 w-[50%] justify-center items-center mx-auto mt-4'
                            onPress={() => handleSubmit()}
                        >
                            <Text className='text-lg font-bold text-white'>INGRESAR</Text>
                        </TouchableOpacity>
                    </View>
                    )}
                </Formik>
            </ScrollView>
        </>
      )}
      <StatusBar style="auto" /> 
    </ScrollView>
  );
}