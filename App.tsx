import { useState } from 'react';
import { ScrollView, View, Text, Alert, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ContactCard } from './components/ContactCard';
import { contactsData } from './data/contacts';
import { Contact } from './types/Contact';

export default function App(): JSX.Element {
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Handler para cuando se presiona un contacto
  const handleContactPress = (contact: Contact): void => {
    Alert.alert(
      contact.name,
      `📱 ${contact.phone}\n📧 ${contact.email}\n💼 ${contact.profession}${
        contact.company ? `\n🏢 ${contact.company}` : ''
      }`,
      [
        {
          text: 'Llamar',
          onPress: () => console.log('Llamar:', contact.phone),
        },
        { text: 'Email', onPress: () => console.log('Email:', contact.email) },
        { text: 'Cerrar', style: 'cancel' },
      ]
    );
  };

  // Filtrar contactos según búsqueda (incluye normalización básica)
  const normalizeText = (text: string): string =>
    text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  const filteredContacts = contactsData.filter(
    (contact) =>
      normalizeText(contact.name).includes(normalizeText(searchQuery)) ||
      normalizeText(contact.profession).includes(normalizeText(searchQuery))
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-blue-600 px-5 py-6">
        <View className="flex-row items-center justify-between">
          <View>
            <Text className="text-white text-3xl font-bold">Contactos</Text>
            <Text className="text-blue-100 mt-1">
              {contactsData.length} contactos guardados
            </Text>
          </View>
          <View className="bg-white/20 w-12 h-12 rounded-full items-center justify-center">
            <Text className="text-white text-2xl">👥</Text>
          </View>
        </View>

        {/* Barra de búsqueda */}
        <View className="mt-4">
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Buscar contactos..."
            placeholderTextColor="#93c5fd"
            className="bg-white/20 text-white px-4 py-3 rounded-lg"
          />
        </View>
      </View>

      {/* Lista de contactos */}
      <ScrollView className="flex-1 pt-4">
        {(searchQuery ? filteredContacts : contactsData).length > 0 ? (
          (searchQuery ? filteredContacts : contactsData).map((contact) => (
            <ContactCard key={contact.id} contact={contact} onPress={handleContactPress} />
          ))
        ) : (
          <View className="items-center justify-center py-20">
            <Text className="text-6xl mb-4">🔍</Text>
            <Text className="text-xl text-gray-500">No se encontraron contactos</Text>
          </View>
        )}

        {/* Footer */}
        <View className="items-center py-8">
          <Text className="text-gray-400 text-sm">Fin de la lista</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
