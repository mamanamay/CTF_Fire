/**
 * plugins/webfontloader.js
 *
 * webfontloader documentation: https://github.com/typekit/webfontloader
 */

export async function loadFonts () {
  const webFontLoader = await import(/* webpackChunkName: "webfontloader" */'webfontloader')

  webFontLoader.load({ 
    custom: {
      families: ['TorsilpKanittha'],  // ชื่อของฟอนต์ที่คุณกำหนดใน @font-face
      urls: ['@/assets/styles.css'],  // ไฟล์ CSS ที่ประกาศ @font-face
    },
  })
}

