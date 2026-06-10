# Bitácora de Proyecto

Web app colaborativa para que un equipo de construcción/minería registre, en
terreno y desde el celular, avances, incidentes y observaciones con fotos y
adjuntos. Cada acción queda en un **log de auditoría inmutable** generado por
triggers de Postgres (no por el frontend). Stack: Vite + React 18 + Supabase.

---

## 1. Setup de Supabase (paso a paso)

1. **Crear proyecto**: entra a [app.supabase.com](https://app.supabase.com),
   crea un proyecto nuevo y espera a que termine de aprovisionarse.
2. **Pegar el esquema**: abre **SQL Editor → New query**, copia el contenido
   completo de [`supabase/schema.sql`](supabase/schema.sql), pégalo y ejecuta
   (**Run**). Crea tablas, triggers de auditoría, inmutabilidad, RLS y el bucket.
   El script es idempotente: puedes volver a ejecutarlo sin romper nada.
3. **Verificar el bucket `bitacora`**: ve a **Storage**. Debe existir un bucket
   privado llamado `bitacora`.
   - **Plan B (si no se creó por SQL)**: en **Storage → New bucket**, nombre
     `bitacora`, **deja desmarcado "Public bucket"** y créalo. Las políticas de
     acceso ya quedaron aplicadas por el `schema.sql` sobre `storage.objects`.
4. **Desactivar confirmación por email** (simplifica el onboarding del equipo):
   **Authentication → Sign In / Providers → Email** y desactiva
   **"Confirm email"**. Así cada persona puede ingresar apenas crea su cuenta.
5. **Copiar credenciales**: **Project Settings → API**. Necesitas:
   - **Project URL** → `VITE_SUPABASE_URL`
   - **anon public** key → `VITE_SUPABASE_ANON_KEY`

> ⚠️ **Nunca** uses la `service_role` key en el frontend. Solo URL y anon key.

---

## 2. Setup local

```bash
cp .env.example .env      # completa VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY
npm install
npm run dev
```

Abre la URL que imprime Vite (por defecto `http://localhost:5173`).

---

## 3. Deploy en Netlify

1. Sube este repo a GitHub y conéctalo en Netlify (**Add new site → Import**).
2. Configuración de build (ya viene en `netlify.toml`):
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
3. En **Site settings → Environment variables**, agrega las 2 variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Deploy. El redirect SPA ya está configurado en `netlify.toml`.

---

## 4. Onboarding del equipo

No hay panel de administración: cada persona **crea su propia cuenta** desde la
pantalla de login (pestaña "Crea tu cuenta"), ingresando nombre, email y
contraseña. Al registrarse, un trigger crea automáticamente su perfil.

---

## 5. Checklist de verificación manual

- [ ] `npm run build` compila sin errores.
- [ ] Un usuario nuevo se registra y aparece su fila en `profiles`
      (Table editor → profiles).
- [ ] Puede crear una entrada con 2 fotos y 1 PDF; aparece en la bitácora con
      las fotos visibles y el adjunto descargable.
- [ ] Una segunda cuenta ve la entrada y la comenta; el comentario aparece en
      tiempo real en la primera sesión.
- [ ] `audit_log` muestra, para ese escenario: **1** `NUEVA_ENTRADA` +
      **3** `ARCHIVO_SUBIDO` + **1** `NUEVO_COMENTARIO`.
- [ ] `update`/`delete` sobre `entradas` o `audit_log` (desde SQL Editor como
      rol autenticado, o vía API) **falla** con "Registro inmutable".
- [ ] Sin sesión, ninguna tabla ni objeto de Storage es legible.
- [ ] La interfaz es usable a 380 px de ancho.

---

## Arquitectura y decisiones

- **La integridad vive en la base de datos**, no en el cliente: RLS en las 5
  tablas + triggers de auditoría (`AFTER INSERT`) + triggers de inmutabilidad
  (`BEFORE UPDATE/DELETE`). El frontend no puede saltarse estas reglas.
- **Auditoría desnormalizada**: `audit_log` guarda `usuario_nombre` y un
  snapshot en `detalle` para leerse sin joins y sobrevivir si se borra el perfil.
- **Storage privado**: los archivos se sirven con *signed URLs* (expiración 1 h).
  Convención de path: `{user_id}/{entrada_id}/{timestamp}_{nombre_sanitizado}`.
- **Mínimo de dependencias**: solo `react`, `react-dom` y `@supabase/supabase-js`.
  Compresión de imágenes y helpers de fecha son código propio.

## Fuera de alcance (a propósito)

Sin roles/admin, sin edición/borrado de entradas, sin notificaciones, sin export
a PDF, sin modo offline, sin tests, sin TypeScript, sin dark mode.
