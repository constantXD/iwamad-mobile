import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Redirect } from 'expo-router';
import { useAuth } from '../src/context/AuthContext';
import { signOutUser } from '../src/lib/auth';
import { decodeTokenPayload } from '../src/lib/jwt';

export default function AccountScreen() {
  const { user, status } = useAuth();
  const [expiresIn, setExpiresIn] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    if (!user) {
      setExpiresIn(null);
      return;
    }
    user.getIdToken().then((token) => {
      if (!active) return;
      const payload = decodeTokenPayload(token);
      setExpiresIn(Math.round((payload.exp * 1000 - Date.now()) / 60000));
    });
    return () => {
      active = false;
    };
  }, [user]);

  if (status === 'loading') {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>Checking sign-in</Text>
      </View>
    );
  }

  if (!user) {
    return <Redirect href="/login" />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Signed in as {user.email}</Text>
      {expiresIn !== null ? (
        <Text style={styles.subtitle}>Token expires in {expiresIn} min</Text>
      ) : null}
      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        onPress={() => signOutUser()}
      >
        <Text style={styles.buttonText}>Sign out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
  },
  subtitle: {
    fontSize: 15,
    color: '#555',
  },
  text: {
    fontSize: 16,
  },
  button: {
    marginTop: 8,
    minHeight: 44,
    paddingHorizontal: 20,
    borderRadius: 8,
    backgroundColor: '#c62828',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.8,
  },
});
