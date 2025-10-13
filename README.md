# Nuxt Minimal Starter

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## โครงสร้างโปรเจ็ค

โปรเจ็คนี้เป็น Nuxt 3 application ที่มีโครงสร้างดังนี้:

```
project-bills/
├── app.vue                 # Root component หลัก
├── nuxt.config.ts          # ไฟล์ configuration ของ Nuxt
├── package.json            # Dependencies และ scripts
├── tsconfig.json           # TypeScript configuration
├── assets/
│   └── css/
│       └── main.css        # Global CSS styles
├── components/             # Vue components ที่ใช้ซ้ำได้
│   ├── Form/
│   │   ├── Form-Create-Bill.vue    # Form สร้างบิล (Parent)
│   │   └── Form-Input-Amount.vue   # Input จำนวนเงิน (Child)
│   ├── List/
│   │   ├── List-Bills.vue          # รายการบิล (Parent)
│   │   └── List-Item-Bill.vue      # รายการบิลแต่ละอัน (Child)
│   └── Modal/
│       └── Modal-Confirm.vue       # Modal ยืนยัน
├── middleware/
│   └── 01.setup.global.ts  # Global middleware
├── pages/
│   ├── index.vue           # หน้าแรก (/)
│   └── login.vue           # หน้า login (/login)
├── public/
│   ├── favicon.ico         # ไอคอนเว็บไซต์
│   └── robots.txt          # SEO robots file
└── stores/
    └── auth.ts             # Pinia store สำหรับ authentication
```

### คำอธิบายโฟลเดอร์

- **`pages/`**: Auto-routing โดย Nuxt จะสร้าง route ตาม file structure
- **`components/`**: Vue components ที่สามารถ import อัตโนมัติ
  - จัดโครงสร้างโฟลเดอร์ตามหน้าที่ เช่น `Form/`, `List/`, `Modal/`
  - ตั้งชื่อให้บ่งบอกการใช้งาน เช่น `Form-List-Bill.vue`, `Modal-Edit-User.vue`
  - ใช้ Parent-Child pattern: Component แม่จัดการ logic/API, Component ลูกรับ state/props
- **`middleware/`**: Functions ที่รันก่อนเข้าหน้าต่างๆ
- **`stores/`**: Pinia stores สำหรับ state management
- **`assets/`**: Files ที่ต้องการ process เช่น CSS, images
- **`public/`**: Static files ที่เข้าถึงได้โดยตรง

## Setup

Make sure to install dependencies:

```bash
# yarn
yarn install

```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# yarn
yarn dev
```

## Production

Build the application for production:

```bash
# yarn
yarn build
```

Locally preview production build:

```bash
# yarn
yarn preview
```

