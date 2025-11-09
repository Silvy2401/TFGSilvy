# ================================================
# Script de Limpieza - Eliminar archivos obsoletos
# ================================================
# Este script elimina todos los archivos relacionados con la API de Makeup

Write-Host "================================================" -ForegroundColor Cyan
Write-Host "Limpieza de archivos obsoletos de API Makeup" -ForegroundColor Cyan
Write-Host "================================================" -ForegroundColor Cyan
Write-Host ""

$baseDir = "d:\DAW\TFG SILVY\nodesql"

# Lista de archivos y carpetas a eliminar
$itemsToDelete = @(
    "Controllers\productController.js",
    "Models\local",
    "Models\mysql\productModel.js",
    "routes\maquillaje",
    "Schemas\products.js",
    "makeupProducts"
)

foreach ($item in $itemsToDelete) {
    $fullPath = Join-Path $baseDir $item
    
    if (Test-Path $fullPath) {
        Write-Host "Eliminando: $item" -ForegroundColor Yellow
        Remove-Item -Path $fullPath -Recurse -Force
        Write-Host "  ✓ Eliminado" -ForegroundColor Green
    } else {
        Write-Host "Ya eliminado: $item" -ForegroundColor Gray
    }
}

Write-Host ""
Write-Host "================================================" -ForegroundColor Cyan
Write-Host "Limpieza completada exitosamente" -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Archivos relacionados con la API de Makeup eliminados." -ForegroundColor White
Write-Host "El proyecto ahora está 100% enfocado en Ticketmaster." -ForegroundColor White
