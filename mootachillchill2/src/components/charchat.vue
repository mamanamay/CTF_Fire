<template>
  <div>
    <img :src="characterImage" alt="Character Image" v-if="characterImage && characterImage !== 'defaultCharacterURL'" />
    <div v-else>รูปภาพไม่ถูกพบ</div>
  </div>
</template>

<script>
export default {
  props: {
    characterImage: {
      type: String,
      required: true
    }
  },
  mounted() {
    console.log('Character Image URL:', this.characterImage);  // ตรวจสอบว่า URL ที่ส่งเข้ามาใช่หรือไม่
  }
};
</script>
