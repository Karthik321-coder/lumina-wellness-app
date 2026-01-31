# APK Signing Script for Windows
# Run this in PowerShell from project root

param(
    [string]$KeystorePath = "lumina-release.keystore",
    [string]$KeyAlias = "lumina",
    [string]$InputApk = "android\app\build\outputs\apk\release\app-release-unsigned.apk",
    [string]$OutputApk = "android\app\build\outputs\apk\release\lumina-signed.apk"
)

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Lumina APK Signing Tool" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if keystore exists
if (-not (Test-Path $KeystorePath)) {
    Write-Host "Keystore not found. Creating new keystore..." -ForegroundColor Yellow
    Write-Host ""
    
    # Create keystore
    $keystoreCmd = "keytool -genkey -v -keystore $KeystorePath -alias $KeyAlias -keyalg RSA -keysize 2048 -validity 10000"
    Write-Host "Run this command to create keystore:" -ForegroundColor Green
    Write-Host $keystoreCmd -ForegroundColor White
    Write-Host ""
    Write-Host "After creating keystore, run this script again." -ForegroundColor Yellow
    exit 1
}

Write-Host "✓ Keystore found: $KeystorePath" -ForegroundColor Green

# Check if input APK exists
if (-not (Test-Path $InputApk)) {
    Write-Host "✗ Input APK not found: $InputApk" -ForegroundColor Red
    Write-Host ""
    Write-Host "Build release APK first:" -ForegroundColor Yellow
    Write-Host "  npm run build:apk:release" -ForegroundColor White
    exit 1
}

Write-Host "✓ Input APK found: $InputApk" -ForegroundColor Green
Write-Host ""

# Get APK size
$apkSize = [math]::Round((Get-Item $InputApk).Length / 1MB, 2)
Write-Host "APK Size: $apkSize MB" -ForegroundColor Cyan

# Sign the APK
Write-Host ""
Write-Host "Signing APK..." -ForegroundColor Yellow

try {
    # Try using apksigner first (Android SDK build-tools)
    $buildToolsPath = Get-ChildItem -Path "$env:LOCALAPPDATA\Android\Sdk\build-tools" -Directory | Sort-Object Name -Descending | Select-Object -First 1
    
    if ($buildToolsPath) {
        $apksigner = Join-Path $buildToolsPath.FullName "apksigner.bat"
        
        if (Test-Path $apksigner) {
            Write-Host "Using apksigner from: $($buildToolsPath.Name)" -ForegroundColor Gray
            & $apksigner sign --ks $KeystorePath --ks-key-alias $KeyAlias --out $OutputApk $InputApk
        }
        else {
            throw "apksigner not found"
        }
    }
    else {
        throw "Android SDK build-tools not found"
    }
}
catch {
    Write-Host "apksigner not available, using jarsigner..." -ForegroundColor Yellow
    
    # Fallback to jarsigner
    jarsigner -verbose -sigalg SHA256withRSA -digestalg SHA-256 -keystore $KeystorePath $InputApk $KeyAlias
    
    # Copy signed APK
    Copy-Item $InputApk $OutputApk -Force
}

# Verify signing
if (Test-Path $OutputApk) {
    $signedSize = [math]::Round((Get-Item $OutputApk).Length / 1MB, 2)
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Green
    Write-Host "✓ APK SIGNED SUCCESSFULLY!" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Green
    Write-Host ""
    Write-Host "Signed APK: $OutputApk" -ForegroundColor White
    Write-Host "Size: $signedSize MB" -ForegroundColor White
    Write-Host ""
    Write-Host "Next Steps:" -ForegroundColor Cyan
    Write-Host "1. Upload to Amazon Appstore: https://developer.amazon.com" -ForegroundColor White
    Write-Host "2. Upload to Samsung Galaxy Store: https://seller.samsungapps.com" -ForegroundColor White
    Write-Host ""
}
else {
    Write-Host "✗ Signing failed. Check the error messages above." -ForegroundColor Red
    exit 1
}
