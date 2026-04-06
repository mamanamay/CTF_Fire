<template>
    <div>
      <v-btn @click="openDialog">Open Dialog</v-btn>
    </div>
  </template>
  
  <script>
  export default {
    props: ['dialogType'],
    methods: {
      openDialog() {
        if (this.dialogType === 'login') {
          this.$emit('open-login-dialog');
        }
        // อาจเพิ่ม dialog อื่นได้ในอนาคต
      }
    }
  };
  </script>
  