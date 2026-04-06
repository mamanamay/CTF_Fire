<template>
  <div class="profile-container">
    <!-- คอนเทนเนอร์ของรูปโปรไฟล์ -->
    <div class="profile-picture" @click="triggerFileInput">
      <img v-if="profilePicture" :src="profilePicture" alt="Profile Picture" class="profile-img" />
      <v-icon v-else size="150" color="grey lighten-1">mdi-account-circle</v-icon>

      <!-- ซ่อน input file -->
      <input type="file" ref="fileInput" @change="onFileChange" accept="image/*" style="display: none;" />
    </div>

    <!-- คอนเทนเนอร์ของข้อมูล -->
    <div class="profile-info">
      <div class="username-edit-container">
        <div class="username-display">
          <p v-if="!isEditingUsername">Username: {{ username }}</p>
          <v-text-field 
            v-if="isEditingUsername" 
            v-model="newUsername" 
            label="Edit Username"
            class="edit-username-input"
          ></v-text-field>
          <!-- ปุ่มไอคอนสำหรับ Edit, Save, และ Cancel -->
          <v-btn icon v-if="!isEditingUsername" @click="enableEditUsername" class="ml-10">
            <v-icon color="primary">mdi-pencil</v-icon>
          </v-btn>
          <v-btn icon v-if="isEditingUsername" @click="saveUsername" class="ml-10 mb-5">
            <v-icon color="success">mdi-check</v-icon>
          </v-btn>
          <v-btn icon v-if="isEditingUsername" @click="cancelEdit" class="ml-10 mb-5">
            <v-icon color="error">mdi-close</v-icon>
          </v-btn>
        </div>
      </div>
      <p>Email: {{ email }}</p>
    </div>

    <v-row justify="center" class="">
      <v-col class="d-flex justify-center">
        <v-btn :to="'/home'" color="secondary" block>Back</v-btn>
      </v-col>
    </v-row>
  </div>  
</template>

<script>
import { ref, onMounted } from 'vue';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { getStorage, ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage';
import { auth, db } from '@/firebase.js';
import { onAuthStateChanged } from 'firebase/auth';

export default {
  setup() {
    const username = ref('');
    const newUsername = ref('');
    const email = ref('');
    const profilePicture = ref('');
    const fileInput = ref(null);
    const userId = ref('');
    const isEditingUsername = ref(false);

    const fetchUserData = async () => {
      try {
        if (userId.value) {
          const userRef = doc(db, 'users', userId.value);
          const userSnap = await getDoc(userRef);
          if (userSnap.exists()) {
            const userData = userSnap.data();
            username.value = userData.displayName;
            newUsername.value = userData.displayName;
            email.value = userData.email;
            profilePicture.value = userData.profilePicture || '';
          }
        } else {
          console.error('No user ID available');
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
      }
    };

    const triggerFileInput = () => {
      fileInput.value.click();
    };

    const onFileChange = async (event) => {
      const file = event.target.files[0];
      if (file && userId.value) {
        try {
          const storage = getStorage();
          const storageReference = storageRef(storage, `profile_pictures/${userId.value}`);
          await uploadBytes(storageReference, file);
          const fileURL = await getDownloadURL(storageReference);

          await updateDoc(doc(db, 'users', userId.value), {
            profilePicture: fileURL,
          });

          profilePicture.value = fileURL;
        } catch (error) {
          console.error('Error uploading profile picture:', error);
        }
      }
    };

    const enableEditUsername = () => {
      isEditingUsername.value = true;
    };

    const cancelEdit = () => {
      isEditingUsername.value = false;
      newUsername.value = username.value;
    };

    const saveUsername = async () => {
      try {
        if (newUsername.value && userId.value) {
          await updateDoc(doc(db, 'users', userId.value), {
            displayName: newUsername.value,
          });
          username.value = newUsername.value;
          isEditingUsername.value = false;
        }
      } catch (error) {
        console.error('Error updating username:', error);
      }
    };

    onMounted(() => {
      onAuthStateChanged(auth, (user) => {
        if (user) {
          userId.value = user.uid;
          fetchUserData();
        } else {
          console.error('User is not authenticated');
        }
      });
    });

    return {
      username,
      newUsername,
      email,
      profilePicture,
      fileInput,
      isEditingUsername,
      triggerFileInput,
      onFileChange,
      enableEditUsername,
      saveUsername,
      cancelEdit,
    };
  },
};
</script>

<style scoped>
.profile-container {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  margin-top: -250px;
  padding: 20px;
}

.profile-picture {
  margin-bottom: 20px;
  margin-top: 100px;
  cursor: pointer;
}

.profile-info {
  display: flex;
  flex-direction: column;
  margin-top: 100px;
  line-height: 2.5;
}

.profile-img {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  object-fit: cover;
}

.username-edit-container {
  display: flex;
  align-items: center;
  gap: 10px;
}

.username-display {
  display: flex;
  align-items: center;
}

.edit-username-input {
  width: 200px;
}
</style>
