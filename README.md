# Real-time WebSocket Chat Application

Ushbu loyiha Node.js va WebSocket (`ws`) yordamida yaratilgan zamonaviy (Glassmorphism uslubidagi) real vaqtda ishlovchi chat dasturidir.

## Talablar

Ushbu dasturni ishga tushirish uchun kompyuteringizda quyidagilar o'rnatilgan bo'lishi kerak:
- **Node.js** (https://nodejs.org saytidan yuklab oling)
- **NPM** (Node.js bilan birga keladi)

## O'rnatish va Ishga tushirish (JS orqali)

1. **Loyihani sozlash:**
   Terminalni (yoki Command Prompt / PowerShell) ushbu papkada (`C:\Users\user\.gemini\antigravity\scratch\websocket-chat`) oching va quyidagi buyruqni kiriting:
   ```bash
   npm install express ws
   ```

2. **Serverni ishga tushirish:**
   Kutubxonalar o'rnatilgandan so'ng, serverni ishga tushirish uchun ushbu buyruqni kiriting:
   ```bash
   node server.js
   ```
   Terminalda quyidagi yozuv paydo bo'lishi kerak: `Server is running on http://localhost:3000`

3. **Chatdan foydalanish:**
   Brauzeringizni oching va quyidagi manzilga kiring:
   👉 **http://localhost:3000**

   Siz ushbu manzilni birdaniga bir nechta oynalarda (yoki telefoningizdan, agar bir xil Wi-Fi tarmog'ida bo'lsangiz `http://<KOMPYUTER_IP_MANZILI>:3000` orqali) ochib, real vaqt rejimida yozishib ko'rishingiz mumkin.

## Xususiyatlari
- **O'ta zamonaviy dizayn (Glassmorphism):** Shisha effekti, chiroyli gradientlar, silliq animatsiyalar.
- **Real vaqtda ishlash:** Xabarlar hech qanday kechikishsiz yetkazib beriladi.
- **Avtomatik qayta ulanish:** Agar server uzilib qolsa, klient avtomatik ravishda qayta ulanishga harakat qiladi.
- **Responsive (Moslashuvchan):** Telefon va kompyuter ekranlarida birdek chiroyli ko'rinadi.

## Fayllar strukturasi
- `server.js` - Backend WebSocket va Express server.
- `public/index.html` - Foydalanuvchi interfeysi (UI).
- `public/style.css` - Zamonaviy dizayn kodlari.
- `public/script.js` - Frontend WebSocket mantiqiy qismi.
