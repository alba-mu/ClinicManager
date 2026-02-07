# 🏥 Clinic Manager

Aplicació integral de gestió hospitalària que combina un front-end reactiu amb un back-end d'alt rendiment. El projecte implementa un cicle complet de dades (CRUD), autenticació segura i una interfície optimitzada per a entorns clínics.

[🚀 Live Demo](https://your-link.pages.dev)

## 🧰 Tech Stack

- **Frontend:** React 18 + Vite + TypeScript + Bootstrap 5
- **Backend:** Python 3.13 + FastAPI + JWT Auth
- **Database:** PostgreSQL 18 (Dockerized)
- **Runtime**: Deno / UV (Astral)

## 🧭 Project Structure

```
.
├── client/                 # Front-end (React + Vite)
│   ├── src/
│       ├── components/     # Components modulars (Modals, Forms, Lists)
│       ├── layout/         # Estructures comunes i Navegació
│       ├── pages/          # Vistes completes de l'aplicació
│       │   └── protected/  # Rutes sota control d'accés (Auth)
│       ├── types/          # Definicions de TypeScript (Interfaces)
│       ├── utils/          # Lògica d'autenticació i fetchers API
│       └── styles/         # CSS Personalitzat i variables globals
│ 
├── server/                 # Back-end (FastAPI)
│   ├── api.py                  # Definició de rutes i controladors
│   ├── db.py                   # Configuració base de dades / Connexió
│   ├── model.py                # Models de dades de la DB
│   ├── storage.py              # Capa d'accés a dades
│   └── users.py                # Lògica de seguretat i xifrat de contrasenyes
│
└── docker-compose.yml      # Gestió de contenidors
```

## 🚀 Getting Started

### 1. Preparació de l'entorn (Windows)
Aquest projecte està dissenyat per executar-se en un entorn Linux. Si utilitzes Windows, és **imprescindible** utilitzar **WSL (Windows Subsystem for Linux)** per garantir la compatibilitat amb Python i Docker:

1. Obre VS Code al directori del projecte.
2. Prem `F1`, escriu `WSL: Connect to WSL` i selecciona la teva distribució.
3. Assegura't que la terminal integrada de VS Code mostri el prompt de Linux (ex: `user@ubuntu`).

### 2. Infraestructura de Dades (Docker)
L'aplicació requereix una base de dades PostgreSQL activa. Utilitzarem Docker per aixecar-la ràpidament:

* **Aixecar el contenidor:**
    ```sh
    docker run -d --name postgres --restart=always -p 5432:5432 \
      -e POSTGRES_PASSWORD=password -e POSTGRES_USER=postgres postgres:18
    ```

* **Crear la base de dades:**
    Executa aquesta comanda per inicialitzar la base de dades requerida per la configuració del servidor:
    ```sh
    docker exec -it postgres psql -U postgres -c "CREATE DATABASE clinic;"
    ```

### 3. Execució del Servidor (Backend)
El backend està construït amb FastAPI i utilitza `uv` per a la gestió eficient de paquets Python.

1. **Instal·la el gestor `uv`:**
   ```sh
   curl -LsSf [https://astral.sh/uv/install.sh](https://astral.sh/uv/install.sh) | sh
    ```
2. **Arrenca el servidor amb Deno:**
    ```sh
    deno task server
    ```

### 4. Execució del Client (Frontend)
El frontend és una SPA (Single Page Application) feta amb React i Vite.
1. **Instal·la les dependències:**
    ```sh
    deno install --allow-scripts=npm:@swc/core
    ```
2. **Inicia el servidor de desenvolupament:**
    ```sh
    deno task client
    ```

## ✨ Features

- **Gestió de Pacients:** CRUD complet amb validació de dades en temps real.
- **Filtrat Intel·ligent:** Cerca dinàmica i ordenació avançada (per cognoms, DNI, etc.).
- **Seguretat:** Sistema de Login amb JWT i persistència d'estat.
- **Interfície Responsive:** Disseny adaptatiu per a dispositius mòbils i escriptoris.

## 👤 Autoria

Projecte desenvolupat com a entrega acadèmica. Documentació i manteniment a càrrec de l’alumne/a responsable del repositori.

- Desenvolupador: Alba Muñoz
- Institució: Institut Provençaca - CFGS Desenvolupament d'Aplicacions Web amb Perfil Bioinformàtic
- Data de creació: 2026-02-07
