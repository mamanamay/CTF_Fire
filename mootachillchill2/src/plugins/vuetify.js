// Styles
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

// Vuetify
import { createVuetify } from 'vuetify'
import { lightTheme, darkTheme } from './theme'
import '@/assets/styles.css'; // นำเข้า CSS ที่อ้างอิงฟอนต์

// ดึงธีมที่บันทึกไว้ใน localStorage ถ้ามี
const savedTheme = localStorage.getItem('user-theme') || 'lightTheme';

export default createVuetify({
  theme: {
    defaultTheme: savedTheme, // ใช้ธีมที่บันทึกไว้ใน localStorage หรือค่าเริ่มต้นคือ 'lightTheme'
    themes: {
      lightTheme,
      darkTheme
    },
    typography: {
      fontFamily: 'TorsilpKanittha, sans-serif',  // ฟอนต์หลักที่ใช้งานทั่วทั้งแอป
    },
  },
})
