#!/bin/bash

# Script para detener el frontend Next.js

echo "🛑 Deteniendo Frontend Next.js..."

# Buscar y matar procesos en el puerto 3000
if lsof -Pi :3000 -sTCP:LISTEN -t >/dev/null 2>&1 ; then
    echo "Encontrado proceso en puerto 3000, deteniendo..."
    lsof -ti:3000 | xargs kill -9 2>/dev/null
    sleep 1
    echo "✅ Frontend detenido"
else
    echo "ℹ️  No hay frontend corriendo en el puerto 3000"
fi

