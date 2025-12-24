import { supabase } from '@/lib/supabase';
import { useAuth } from '@/providers/AuthProvider';
import { View, Text, Button } from 'react-native';

const ProfileScreen = () => {
  const { profile } = useAuth();

  return (
    <View>
      <Text>Profile</Text>

      <Button
        title="Sign out"
        onPress={async () => {
          if (!profile) return;
          await supabase
            .from('profiles')
            .update({ expo_push_token: null })
            .eq('id', profile.id);
          await supabase.auth.signOut();
        }}
      />
    </View>
  );
};

export default ProfileScreen;
