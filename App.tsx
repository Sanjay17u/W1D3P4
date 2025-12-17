import React, { useEffect, useState } from 'react'
import { Text, View, StyleSheet, FlatList, TextInput, Pressable   } from 'react-native'



function App() {

  const [users, setUsers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [filteredUsers, setFilteredUsers] = useState<any[]>([])
  const [search, setSearch] = useState('')
  const [expandedUserId, setExpandedUserId] = useState<number | null>(null)

  useEffect(function () {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => response.json())
      .then((data) => { setUsers(data); setFilteredUsers(data); setLoading(false); })
      .catch((error) => { console.log(error); setLoading(false); })
  }, [])


  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>
          Loading...
        </Text>
      </View>
    )
  }


  if (!loading && users.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>
          No data found
        </Text>
      </View>
    )
  }

  const handleSearch = (text: string) => {
    setSearch(text)

    const filtered = users.filter(function (item) {
      return item.username.toLowerCase().includes(text.toLowerCase())
    })

    setFilteredUsers(filtered)

  }


  const handePress = (id: number) => {
    if (expandedUserId === id) {
        setExpandedUserId(null)
    } else {
      setExpandedUserId(id)
      }
  }


  return (
    <>
      <View style={styles.container}>

        <TextInput
          style={styles.Input}
          placeholder='Search By Username'
          placeholderTextColor="gray"
          value={search}
          onChangeText={ handleSearch }
        />

        <FlatList
          data={filteredUsers}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollViewContent}
          ListEmptyComponent={
            <Text style={styles.loadingText}>No users found</Text>
          }
          renderItem={
            ({ item }) => {
                return  <Pressable style={styles.ListContainer} onPress={() => handePress(item.id)}>
                          <Text style={styles.dataText}>Username: { item.username }</Text>
                  
              {expandedUserId === item.id && (
                <>
                  <Text style={styles.dataText}>Email: {item.email}</Text>
                  <Text style={styles.dataText}>Phone: {item.phone}</Text>
                  <Text style={styles.dataText}>Website: {item.website}</Text>
                  <Text style={styles.dataText}>
                    Company: {item.company?.name}
                  </Text>
                </>
              )}
                        </Pressable>
            }
          }
        />

      </View>
    </>
  )
}



export default App


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center'
  },

  scrollViewContent: {
    alignItems: 'center',
    paddingBottom: 30
  },

  ListContainer: {
    width: '80%',
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 15,
    marginTop: 30
  },

  dataText: {
    color: 'black',
    fontWeight: '700',
    fontSize: 20
  },

  loadingText: {
    color: 'white',
    fontSize: 20
  },

  Input: {
    width: '80%',
    borderRadius: 1,
    borderColor: 'gray',
    borderWidth: 1,
    marginTop: 30,
    color: 'white'
  }
})