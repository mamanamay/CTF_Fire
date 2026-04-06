<template>
  <v-container class="text-center">
    <!-- เพิ่มข้อความกลางหน้า -->
    <h2 style="font-size: 80px; font-weight: 600; margin-top: 100px;">
      ตอบให้หมดละกัน ถ้าคิดว่าเก่งจริง!!
    </h2>
    <p  style="font-size: 45px; font-weight: 600;">ใน</p>
    <p style="font-size: 60px; font-weight: 600; margin-top: 30px;">CTF Fire</p>


    <v-row justify="center">
      <v-col cols="12" md="4" sm="6">
        <!-- ปุ่มที่อยู่ตรงกลางหน้า -->
        <v-btn 
        color="block"
        class="no-margin custom-button"
        width="185"
        height="auto"
          style="position: absolute; bottom: 200px; left: 50%; 
          transform: translateX(-50%); font-size: 32px; padding: 20px 40px; 
          width: 200px; height: 60px; display: flex; justify-content: center; align-items: center;"
          @click="openLoginDialog"
        >
        LOG IN

        </v-btn>
      </v-col>
    </v-row>

    <!-- รวม login dialog -->
    <login ref="loginDialog" />
  </v-container>
</template>

<style scoped>
.no-margin {
  margin: 0; /* กำจัดระยะห่าง */
  margin-right: 7px;
  opacity: 1 !important;
}

.bottom-right {
  position: fixed;
  bottom: 20px; /* ระยะห่างจากขอบล่าง */ 
  right: 20px;
  z-index: 1000;
}

.large-text-field ::v-deep input {
  font-size: 60px !important;
}
.text-field-inline {
  display: flex;
  align-items: center;
  opacity: 1 !important;
}
.text-field-inline h1 {
  margin-right: 10px; 
}
</style>
<script>

import AddDialog from '@/components/dialog/AddDialog.vue';
import login from '@/components/dialog/login.vue';

export default {
  components: {
    AddDialog,
    login
  },
  methods: {
    openLoginDialog() {
      this.$refs.loginDialog.openDialog();
    }
  }
};

</script>

