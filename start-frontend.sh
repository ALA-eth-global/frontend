#!/bin/bash

# Script para iniciar el frontend Next.js

echo "🚀 Iniciando Frontend Next.js..."
echo ""

# Cambiar al directorio del frontend
cd "$(dirname "$0")"

# Verificar si el puerto 3000 está en uso
if lsof -Pi :3000 -sTCP:LISTEN -t >/dev/null 2>&1 ; then
    echo "⚠️  El puerto 3000 está en uso. Deteniendo proceso anterior..."
    lsof -ti:3000 | xargs kill -9 2>/dev/null
    sleep 2
fi

# Iniciar el servidor de desarrollo
echo "✅ Iniciando frontend en puerto 3000..."
npm run dev

