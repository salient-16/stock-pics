# setup-prisma.ps1
Write-Host "Setting up Prisma..." -ForegroundColor Cyan

# 1. Install Prisma if missing
Write-Host "1. Checking Prisma installation..." -ForegroundColor Yellow
$prismaInstalled = npm list @prisma/client 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "   Installing Prisma..." -ForegroundColor Green
    npm install @prisma/client prisma
} else {
    Write-Host "   ✅ Prisma already installed" -ForegroundColor Green
}

# 2. Check prisma folder
Write-Host "`n2. Checking Prisma schema..." -ForegroundColor Yellow
if (Test-Path "prisma/schema.prisma") {
    Write-Host "   ✅ Prisma schema exists" -ForegroundColor Green
    Get-Content "prisma/schema.prisma" -First 5
} else {
    Write-Host "   ❌ No prisma/schema.prisma found" -ForegroundColor Red
    Write-Host "   Creating basic schema..." -ForegroundColor Yellow
    
    # Create prisma folder
    New-Item -ItemType Directory -Force -Path "prisma" | Out-Null
    
    # Create basic schema
    @'
// prisma/schema.prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql" // or "mysql", "mongodb", etc.
  url      = env("DATABASE_URL")
}

model Photo {
  id        String   @id @default(cuid())
  imageUrl  String
  title     String?
  price     Float    @default(0)
  approved  Boolean  @default(false)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  userId    String
  
  // Add your actual fields based on your database
}
'@ | Out-File -FilePath "prisma/schema.prisma" -Encoding UTF8
    
    Write-Host "   ✅ Created basic schema" -ForegroundColor Green
}

# 3. Check lib/prisma.ts
Write-Host "`n3. Checking Prisma client..." -ForegroundColor Yellow
if (Test-Path "lib/prisma.ts") {
    Write-Host "   ✅ lib/prisma.ts exists" -ForegroundColor Green
} else {
    Write-Host "   Creating lib/prisma.ts..." -ForegroundColor Yellow
    
    @'
// lib/prisma.ts
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
'@ | Out-File -FilePath "lib/prisma.ts" -Encoding UTF8
    
    Write-Host "   ✅ Created lib/prisma.ts" -ForegroundColor Green
}

# 4. Check .env.local for DATABASE_URL
Write-Host "`n4. Checking database connection..." -ForegroundColor Yellow
$envContent = Get-Content .env.local -ErrorAction SilentlyContinue
if ($envContent -match "DATABASE_URL") {
    Write-Host "   ✅ DATABASE_URL found in .env.local" -ForegroundColor Green
} else {
    Write-Host "   ❌ DATABASE_URL missing in .env.local" -ForegroundColor Red
    Write-Host "   Add your database connection string:" -ForegroundColor Yellow
    Write-Host "   DATABASE_URL='your_connection_string_here'" -ForegroundColor White
}

Write-Host "`n=== Next Steps ===" -ForegroundColor Cyan
Write-Host "1. Run: npx prisma generate" -ForegroundColor White
Write-Host "2. Add DATABASE_URL to .env.local" -ForegroundColor White
Write-Host "3. Restart dev server" -ForegroundColor White