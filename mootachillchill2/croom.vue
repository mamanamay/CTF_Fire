<template>
  <div class="page-container">
    <!-- หัวข้อหลัก -->
    <div class="header">
      <h1>เปิดโต๊ะใหม่</h1>
    </div>

    <!-- หัวข้อย่อย -->
    <div class="sub-header">
      <h2>เลือกเมนูโปรดของคุณ</h2>
    </div>

    <!-- กล่องไอเทมกรุ้ปอยู่กึ่งกลาง -->
    <v-item-group selected-class="bg-primary" class="item-group">
      <v-container class="d-flex justify-center">
        <v-row justify="center">
          <!-- กล่องภาพหมูกระทะ 1 -->
          <v-col cols="10" md="2">
            <v-item v-slot="{ isSelected, selectedClass, toggle }">
              <v-card
                :class="['d-flex align-center', selectedClass]"
                height="100"
                dark
                @click="toggle"
              >
                <div class="text-h3 flex-grow-1 text-center">
                  {{ isSelected ? 'เลือกนี่' : 'ภาพหมูกระทะ 1' }}
                </div>
              </v-card>
            </v-item>
          </v-col>

          <!-- กล่องภาพหมูกระทะ 2 -->
          <v-col cols="10" md="2">
            <v-item v-slot="{ isSelected, selectedClass, toggle }">
              <v-card
                :class="['d-flex align-center', selectedClass]"
                height="100"
                dark
                @click="toggle"
              >
                <div class="text-h3 flex-grow-1 text-center">
                  {{ isSelected ? 'เลือกนี่' : 'ภาพหมูกระทะ 2' }}
                </div>
              </v-card>
            </v-item>
          </v-col>

          <!-- กล่องภาพหมูกระทะ 3 -->
          <v-col cols="10" md="2">
            <v-item v-slot="{ isSelected, selectedClass, toggle }">
              <v-card
                :class="['d-flex align-center', selectedClass]"
                height="100"
                dark
                @click="toggle"
              >
                <div class="text-h3 flex-grow-1 text-center">
                  {{ isSelected ? 'เลือกนี่' : 'ภาพหมูกระทะ 3' }}
                </div>
              </v-card>
            </v-item>
          </v-col>

          <!-- กล่องภาพหมูกระทะ 4 -->
          <v-col cols="10" md="2">
            <v-item v-slot="{ isSelected, selectedClass, toggle }">
              <v-card
                :class="['d-flex align-center', selectedClass]"
                height="100"
                dark
                @click="toggle"
              >
                <div class="text-h3 flex-grow-1 text-center">
                  {{ isSelected ? 'เลือกนี่' : 'ภาพหมูกระทะ 4' }}
                </div>
              </v-card>
            </v-item>
          </v-col>

          <!-- กล่องภาพหมูกระทะ 5 -->
          <v-col cols="10" md="2">
            <v-item v-slot="{ isSelected, selectedClass, toggle }">
              <v-card
                :class="['d-flex align-center', selectedClass]"
                height="100"
                dark
                @click="toggle"
              >
                <div class="text-h3 flex-grow-1 text-center">
                  {{ isSelected ? 'เลือกนี่' : 'ภาพหมูกระทะ 5' }}
                </div>
              </v-card>
            </v-item>
          </v-col>
        </v-row>
      </v-container>
    </v-item-group>

    <!-- เรียงกล่องเมนูในแถวเดียวกัน -->
    <v-container class="menu-container">
      <v-row>
        <!-- เมนูช่วงอายุ -->
        <v-col cols="12" md="4">
          <div class="menu-item">
            <div class="menu-label">ช่วงอายุ</div>
            <v-menu>
              <template v-slot:activator="{ props }">
                <v-btn style="background-color: #ffb08e; color: #ffffff;" v-bind="props">
                  {{ selectedAge || 'เลือกช่วงอายุ' }}
                  <v-icon v-if="selectedAge">mdi-check</v-icon>
                </v-btn>
              </template>
              <v-list>
                <v-list-item @click="selectAge('นักเรียน')">
                  <v-list-item-title>นักเรียน</v-list-item-title>
                </v-list-item>
                <v-list-item @click="selectAge('นักศึกษา')">
                  <v-list-item-title>นักศึกษา</v-list-item-title>
                </v-list-item>
                <v-list-item @click="selectAge('ทำงาน')">
                  <v-list-item-title>ทำงาน</v-list-item-title>
                </v-list-item>
                <v-list-item @click="selectAge('ทุกเพศทุกวัย')">
                  <v-list-item-title>ทุกเพศทุกวัย</v-list-item-title>
                </v-list-item>
              </v-list>
            </v-menu>
          </div>
        </v-col>

        <!-- เมนูจำนวนคน -->
        <v-col cols="12" md="4">
          <div class="menu-item">
            <div class="menu-label">จำนวนคน</div>
            <v-menu>
              <template v-slot:activator="{ props }">
                <v-btn style="background-color: #ffb08e; color: #ffffff;" v-bind="props">
                  {{ selectedPeople || 'เลือกจำนวนคน' }}
                  <v-icon v-if="selectedPeople">mdi-check</v-icon>
                </v-btn>
              </template>
              <v-list>
                <v-list-item @click="selectPeople('3 คน')">
                  <v-list-item-title>3 คน</v-list-item-title>
                </v-list-item>
                <v-list-item @click="selectPeople('4 คน')">
                  <v-list-item-title>4 คน</v-list-item-title>
                </v-list-item>
                <v-list-item @click="selectPeople('5 คน')">
                  <v-list-item-title>5 คน</v-list-item-title>
                </v-list-item>
                <v-list-item @click="selectPeople('6 คน')">
                  <v-list-item-title>6 คน</v-list-item-title>
                </v-list-item>
              </v-list>
            </v-menu>
          </div>
        </v-col>

        <!-- เมนูประเภทโต๊ะ -->
        <v-col cols="12" md="4">
          <div class="menu-item">
            <div class="menu-label">ประเภทโต๊ะ</div>
            <v-menu>
              <template v-slot:activator="{ props }">
                <v-btn style="background-color: #ffb08e; color: #ffffff;" v-bind="props">
                  {{ selectedTableType || 'เลือกประเภทโต๊ะ' }}
                  <v-icon v-if="selectedTableType">mdi-check</v-icon>
                </v-btn>
              </template>
              <v-list>
                <v-list-item @click="selectTableType('สาธารณะ')">
                  <v-list-item-title>สาธารณะ</v-list-item-title>
                </v-list-item>
                <v-list-item @click="selectTableType('ส่วนตัว')">
                  <v-list-item-title>ส่วนตัว</v-list-item-title>
                </v-list-item>
              </v-list>
            </v-menu>
          </div>
        </v-col>
      </v-row>
    </v-container>

    <!-- ปุ่มเปิดโต๊ะ -->
    <div class="footer">
      <v-container>
        <v-row align="center" justify="center">
          <v-col cols="auto">
            <v-btn size="large">เปิดโต๊ะ</v-btn>
          </v-col>
        </v-row>
      </v-container>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      selectedAge: '',
      selectedPeople: '',
      selectedTableType: '',
    };
  },
  methods: {
    selectAge(age) {
      this.selectedAge = age;
    },
    selectPeople(people) {
      this.selectedPeople = people;
    },
    selectTableType(tableType) {
      this.selectedTableType = tableType;
    }
  }
};
</script>

<style scoped>
/* เพิ่มสไตล์สำหรับ container ทั้งหมด */
.page-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh; /* ทำให้เต็มความสูงของหน้าจอ */
}

.header, .sub-header, .item-group {
  margin-bottom: 20px; /* เพิ่มระยะห่างระหว่างส่วนต่าง ๆ */
}

.menu-container {
  margin-top: 67px; /* เพิ่มระยะห่างด้านบนให้กับกล่องเมนู */
}

.footer {
  margin-top: auto; /* ทำให้ปุ่มอยู่ที่ด้านล่างสุด */
  padding: 20px;
  text-align: center;
}

/* สไตล์ของหัวข้อหลัก */
.header {
  text-align: center;
  padding-top: 20px;
}

h1 {
  font-size: 1.3em;
}

/* สไตล์ของหัวข้อย่อย */
.sub-header {
  text-align: left;
  margin-left: 400px;
  margin-bottom: 20px; /* เพิ่มระยะห่างจากหัวข้อย่อย */
}

h2 {
  font-size: 0.8em;
}

/* เพิ่ม margin-top ให้กับ item-group เพื่อเว้นระยะ */
.item-group {
  margin-top: 20px;
}

/* สไตล์สำหรับ label ของเมนูและการจัดตำแหน่งของกล่องเมนู */
.menu-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.menu-label {
  font-size: 0.8em;
  font-weight: bold;
  margin-bottom: 10px; /* เพิ่มระยะห่างระหว่าง label กับกล่องเมนู */
}

.v-list-item-title {
  font-size: 0.5em; /* ปรับขนาดตามที่ต้องการ */
}

.v-btn {
  font-size: 0.5em; /* ปรับขนาดตัวอักษรของปุ่มเมนู */
}


</style>
