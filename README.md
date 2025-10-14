# 🚀 App Hacker News

**Live demo:** [apphackernews.netlify.app](https://apphackernews.netlify.app/)
**Repositorio:** [github.com/Kenkyoo/app-hacker-news](https://github.com/Kenkyoo/app-hacker-news)

---

## 🧠 Descripción

Un clon simplificado de **Hacker News** desarrollado con **Next.js 15**, **Prisma Accelerate** y **TailwindCSS + Preline**.
El proyecto fue diseñado como una práctica para trabajar con bases de datos, autenticación y diseño responsive moderno.

---

## 🧩 Tecnologías principales

* ⚡ **Next.js 15** (con Turbopack)
* 🎨 **TailwindCSS** + **Preline UI**
* 🗄️ **Prisma ORM** + **Accelerate Extension**
* 🔐 **Clerk Auth**
* 🌓 **Next Themes** (modo oscuro / claro)
* ☁️ **Deploy:** Netlify

---

## ⚙️ Instalación local

1. Cloná el repositorio:

   ```bash
   git clone https://github.com/Kenkyoo/app-hacker-news.git
   cd app-hacker-news
   ```

2. Instalá las dependencias:

   ```bash
   npm install
   ```

3. Configurá las variables de entorno en un archivo `.env`:

   ```bash
   DATABASE_URL="tu_url_de_postgres"
   DIRECT_URL="tu_direct_url"
   CLERK_SECRET_KEY="tu_clave_secreta"
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="tu_clave_publica"
   ```

4. Generá el cliente de Prisma:

   ```bash
   npx prisma generate
   ```

5. Ejecutá el servidor de desarrollo:

   ```bash
   npm run dev
   ```

---

## 🧰 Scripts disponibles

| Comando         | Descripción                                   |
| --------------- | --------------------------------------------- |
| `npm run dev`   | Inicia el servidor en modo desarrollo         |
| `npm run build` | Genera la build de producción (usa Turbopack) |
| `npm run start` | Inicia el servidor en modo producción         |
| `npm run lint`  | Ejecuta ESLint para revisar el código         |

---

## 🧑‍💻 Autor

Desarrollado por **Franco** — [@Kenkyoo](https://github.com/Kenkyoo) 🧩

---

## 📜 Licencia

Este proyecto es de uso libre con fines educativos y personales.
