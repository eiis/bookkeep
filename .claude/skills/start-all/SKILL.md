---
name: start-all
description: "One-command startup for the bookkeeping app (记账app). Launches MySQL database, NestJS backend, admin panel, Metro bundler, and Android emulator — then connects everything together. Use this skill whenever the user says 'start all', 'launch services', 'start the app', 'boot everything up', '启动所有服务', '启动', '一键启动', or any variation of wanting to get the full development environment running."
---

# Start All Services — 记账App

This skill launches the entire development stack for the bookkeeping app. It starts services in parallel where possible, waits for dependencies, and skips anything already running.

## Architecture

```
MySQL (Docker, port 3308)
  └─► NestJS Backend (port 3000)
        └─► Admin Panel (Vite, port 5173)
        └─► Metro Bundler (port 8081)
              └─► Android Emulator (emulator-5554)
                    └─► App (com.bookkeepingapp)
```

## Step-by-step instructions

Follow these steps precisely. Use `run_in_background` for long-running processes and launch independent services in parallel.

### 1. Check which services are already running

Run this first to avoid duplicate processes:

```bash
netstat -ano | findstr "LISTENING" | findstr "3000 3308 5173 8081"
```

For each port that is already listening, skip that service's startup step.

Also check if the emulator is running:

```bash
C:/Users/Administrator/AppData/Local/Android/Sdk/platform-tools/adb.exe devices
```

If `emulator-5554` appears as `device`, skip emulator startup.

### 2. Start services (parallel)

Launch all of the following in parallel using `run_in_background: true`. Skip any service whose port is already occupied.

#### 2a. MySQL Database (port 3308)

```bash
cd "C:/Users/Administrator/Desktop/记账app" && docker-compose up -d
```

Wait for Docker to report containers are up.

#### 2b. NestJS Backend (port 3000)

```bash
cd "C:/Users/Administrator/Desktop/记账app" && npm run backend:dev > backend.log 2>&1
```

#### 2c. Admin Panel (port 5173)

```bash
cd "C:/Users/Administrator/Desktop/记账app/packages/admin" && npm run dev > admin.log 2>&1
```

#### 2d. Metro Bundler (port 8081)

**CRITICAL**: Must use the junction path `C:/bookkeeping/packages/mobile` — NOT the original Chinese path. The Chinese characters in `记账app` cause Metro's DependencyGraph to crash with a 500 error.

First, ensure the junction exists:

```bash
cmd.exe //c "if not exist C:\bookkeeping mklink /J C:\bookkeeping C:\Users\Administrator\Desktop\记账app"
```

Then start Metro:

```bash
cd C:/bookkeeping/packages/mobile && npx react-native start --port 8081 > C:/bookkeeping/metro.log 2>&1
```

#### 2e. Android Emulator

```bash
C:/Users/Administrator/AppData/Local/Android/Sdk/emulator/emulator.exe -avd Medium_Phone_API_35 -gpu swiftshader_indirect -no-snapshot-load > /dev/null 2>&1
```

### 3. Wait for services to be ready

After launching, poll until each service is available. Check every 5 seconds, up to 60 seconds total:

```bash
# Check backend
curl -s http://localhost:3000/api/v1/health > /dev/null 2>&1

# Check Metro
curl -s http://localhost:8081/status 2>&1 | grep "packager-status:running"

# Check emulator boot
C:/Users/Administrator/AppData/Local/Android/Sdk/platform-tools/adb.exe wait-for-device
C:/Users/Administrator/AppData/Local/Android/Sdk/platform-tools/adb.exe shell getprop sys.boot_completed 2>&1 | grep "1"
```

### 4. Connect emulator to services

Once the emulator is booted:

```bash
export ADB="C:/Users/Administrator/AppData/Local/Android/Sdk/platform-tools/adb.exe"
"$ADB" reverse tcp:8081 tcp:8081
"$ADB" reverse tcp:3000 tcp:3000
```

### 5. Launch the App

```bash
export ADB="C:/Users/Administrator/AppData/Local/Android/Sdk/platform-tools/adb.exe"
"$ADB" shell am start -n com.bookkeepingapp/.MainActivity
```

### 6. Report status

After everything is up, summarize the status in a table:

| Service          | Port  | Status |
|-----------------|-------|--------|
| MySQL           | 3308  | ✅/⏭️  |
| Backend         | 3000  | ✅/⏭️  |
| Admin Panel     | 5173  | ✅/⏭️  |
| Metro Bundler   | 8081  | ✅/⏭️  |
| Android Emulator| 5554  | ✅/⏭️  |
| App             | —     | ✅     |

Use ✅ for newly started, ⏭️ for already running (skipped).

## Troubleshooting

- **Metro 500 error**: The junction `C:\bookkeeping` might be broken. Delete and recreate: `cmd.exe //c "rmdir C:\bookkeeping" && cmd.exe //c "mklink /J C:\bookkeeping C:\Users\Administrator\Desktop\记账app"`
- **App white screen**: Force-stop and restart: `adb shell am force-stop com.bookkeepingapp && adb shell am start -n com.bookkeepingapp/.MainActivity`
- **Port already in use**: The skill automatically skips services on occupied ports. To force restart, kill the process first: `taskkill //PID <pid> //F`
- **Emulator not found**: Make sure AVD `Medium_Phone_API_35` exists. List AVDs: `C:/Users/Administrator/AppData/Local/Android/Sdk/emulator/emulator.exe -list-avds`
