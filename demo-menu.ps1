# Interactive Demo & Seed Script for Project-041
# Change $BaseUrl to your VPS IP/domain when deploying (e.g. "http://YOUR_VPS_IP/api")
$BaseUrl = "http://localhost/api"
$AppId   = "myganttproject-471e7"

function Invoke-Api {
    param(
        [string]$Method,
        [string]$Path,
        [object]$Body = $null
    )
    $uri = "$BaseUrl$Path"
    try {
        if ($Body) {
            $json = $Body | ConvertTo-Json -Depth 5
            $resp = Invoke-RestMethod -Uri $uri -Method $Method -ContentType "application/json; charset=utf-8" -Body ([System.Text.Encoding]::UTF8.GetBytes($json))
        } else {
            $resp = Invoke-RestMethod -Uri $uri -Method $Method
        }
        Write-Host "[OK] $Method $Path" -ForegroundColor Green
        return $resp
    } catch {
        Write-Host "[ERR] $Method $Path -> $($_.Exception.Message)" -ForegroundColor Red
        return $null
    }
}

function Step1-CreateAdmin {
    Write-Host "`n--- Step 1: Creating Admin User (amin) ---" -ForegroundColor Cyan
    Invoke-Api -Method "Post" -Path "/users/createUser" -Body @{
        appId = $AppId
        username = "amin"
        password = "123456"
        role = "admin"
        isActive = $true
    } | Out-Null
}

function Step2-CreateWorkers {
    Write-Host "`n--- Step 2: Creating 2 Worker Users (peyman, amir) ---" -ForegroundColor Cyan
    Invoke-Api -Method "Post" -Path "/users/createUser" -Body @{
        appId = $AppId
        username = "peyman"
        password = "123456"
        role = "worker"
        isActive = $true
        timeTableUrl = "/api/samples/worker1-timetable.pdf"
    } | Out-Null

    Invoke-Api -Method "Post" -Path "/users/createUser" -Body @{
        appId = $AppId
        username = "amir"
        password = "123456"
        role = "worker"
        isActive = $true
        timeTableUrl = "/api/samples/worker2-timetable.pdf"
    } | Out-Null
}

function Step3-CreateTasks {
    Write-Host "`n--- Step 3: Creating All Local Tasks ---" -ForegroundColor Cyan
    $seed = Get-Content "$PSScriptRoot\seed-data.json" -Raw -Encoding UTF8 | ConvertFrom-Json
    $list = if ($seed.tasks.value) { $seed.tasks.value } else { $seed.tasks }
    foreach ($t in $list) {
        $body = @{
            fa = $t.fa
            en = $t.en
            ownerId = $t.ownerId
            startDate = $t.startDate
            endDate = $t.endDate
            isComplete = [bool]$t.isComplete
            dayColor = $t.dayColor
        }
        Invoke-Api -Method "Post" -Path "/tasks/$AppId" -Body $body | Out-Null
    }
}

function Step4-CreateSubCategories {
    Write-Host "`n--- Step 4: Creating All Report Sub-Categories ---" -ForegroundColor Cyan
    $seed = Get-Content "$PSScriptRoot\seed-data.json" -Raw -Encoding UTF8 | ConvertFrom-Json
    $list = if ($seed.subCategories.value) { $seed.subCategories.value } else { $seed.subCategories }
    foreach ($s in $list) {
        $body = @{
            fa = $s.fa
            en = $s.en
        }
        Invoke-Api -Method "Post" -Path "/reportSubCategories/$AppId" -Body $body | Out-Null
    }
}

function Step5-CreateReportLinks {
    Write-Host "`n--- Step 5: Creating All Report Links ---" -ForegroundColor Cyan
    $seed = Get-Content "$PSScriptRoot\seed-data.json" -Raw -Encoding UTF8 | ConvertFrom-Json
    $list = if ($seed.reportLinks.value) { $seed.reportLinks.value } else { $seed.reportLinks }
    foreach ($l in $list) {
        $body = @{
            nameFa = $l.nameFa
            nameEn = $l.nameEn
            url = $l.url
            ownerId = $l.ownerId
            reportCategory = $l.reportCategory
            reportSubCategory = $l.reportSubCategory
        }
        Invoke-Api -Method "Post" -Path "/reportLinks/$AppId" -Body $body | Out-Null
    }
}

function Step6-SwaggerDemo {
    Write-Host "`n--- Step 6: Running Swagger UI Chrome Automation ---" -ForegroundColor Cyan
    python "$PSScriptRoot\swagger-demo.py" $BaseUrl $AppId
}

function Step8-CleanupAll {
    Write-Host "`n--- Step 8: Cleaning Up All Data (Users, Tasks, SubCategories, ReportLinks) ---" -ForegroundColor Magenta
    $users = Invoke-Api -Method "Get" -Path "/users/$AppId"
    if ($users) {
        foreach ($u in $users) {
            $uid = if ($u._id) { $u._id } else { $u.id }
            if ($uid) { Invoke-Api -Method "Delete" -Path "/users/$AppId/$uid" | Out-Null }
        }
    }
    $tasks = Invoke-Api -Method "Get" -Path "/tasks/$AppId"
    if ($tasks) {
        foreach ($t in $tasks) {
            $tid = if ($t._id) { $t._id } else { $t.id }
            if ($tid) { Invoke-Api -Method "Delete" -Path "/tasks/$AppId/$tid" | Out-Null }
        }
    }
    $subs = Invoke-Api -Method "Get" -Path "/reportSubCategories/$AppId"
    if ($subs) {
        foreach ($s in $subs) {
            $sid = if ($s._id) { $s._id } else { $s.id }
            if ($sid) { Invoke-Api -Method "Delete" -Path "/reportSubCategories/$AppId/$sid" | Out-Null }
        }
    }
    $links = Invoke-Api -Method "Get" -Path "/reportLinks/$AppId"
    if ($links) {
        foreach ($l in $links) {
            $lid = if ($l._id) { $l._id } else { $l.id }
            if ($lid) { Invoke-Api -Method "Delete" -Path "/reportLinks/$AppId/$lid" | Out-Null }
        }
    }
    Write-Host "[DONE] Database cleaned up!" -ForegroundColor Green
}

function Find-UserByName {
    param([string]$Name)
    $users = Invoke-Api -Method "Get" -Path "/users/$AppId"
    if ($users) {
        return $users | Where-Object { $_.username -eq $Name } | Select-Object -First 1
    }
    return $null
}

function Step9-CreateTempUser {
    Write-Host "`n--- Step 9: Creating Temp User (test / test) ---" -ForegroundColor Cyan
    Invoke-Api -Method "Post" -Path "/users/createUser" -Body @{
        appId = $AppId
        username = "test"
        password = "test"
        role = "worker"
        isActive = $true
    } | Out-Null
}

function Step10-RenameTempUser {
    Write-Host "`n--- Step 10: Renaming 'test' -> 'brian' ---" -ForegroundColor Cyan
    $u = Find-UserByName -Name "test"
    if (-not $u) { Write-Host "[WARN] User 'test' not found." -ForegroundColor Yellow; return }
    $uid = if ($u._id) { $u._id } else { $u.id }
    Invoke-Api -Method "Post" -Path "/users/updateUser" -Body @{
        appId = $AppId
        userId = $uid
        username = "brian"
        role = $u.role
        isActive = [bool]$u.isActive
    } | Out-Null
}

function Step11-ChangeTempPassword {
    Write-Host "`n--- Step 11: Changing Password for 'brian' -> 'brian123' ---" -ForegroundColor Cyan
    $u = Find-UserByName -Name "brian"
    if (-not $u) { Write-Host "[WARN] User 'brian' not found." -ForegroundColor Yellow; return }
    $uid = if ($u._id) { $u._id } else { $u.id }
    Invoke-Api -Method "Post" -Path "/users/updateUser" -Body @{
        appId = $AppId
        userId = $uid
        username = $u.username
        role = $u.role
        isActive = [bool]$u.isActive
        password = "brian123"
    } | Out-Null
}

function Step12-DeleteTempUser {
    Write-Host "`n--- Step 12: Deleting Temp User ('brian') ---" -ForegroundColor Cyan
    $u = Find-UserByName -Name "brian"
    if (-not $u) { Write-Host "[WARN] User 'brian' not found." -ForegroundColor Yellow; return }
    $uid = if ($u._id) { $u._id } else { $u.id }
    Invoke-Api -Method "Delete" -Path "/users/$AppId/$uid" | Out-Null
}

while ($true) {
    Write-Host "`n==========================================" -ForegroundColor Yellow
    Write-Host "  Project-041 Interactive Demo & Seed Menu" -ForegroundColor Yellow
    Write-Host "  Target: $BaseUrl  |  AppId: $AppId" -ForegroundColor Gray
    Write-Host "==========================================" -ForegroundColor Yellow
    Write-Host "  1. Create Admin User (amin)"
    Write-Host "  2. Create 2 Worker Users (peyman, amir)"
    Write-Host "  3. Create Sample Tasks for Workers"
    Write-Host "  4. Create Report Sub-Categories"
    Write-Host "  5. Create Report Links"
    Write-Host "  6. Open Swagger UI & Show Users (Demo)"
    Write-Host "  7. Temp User: Create (test / test)"
    Write-Host "  8. Temp User: Rename (test -> brian)"
    Write-Host "  9. Temp User: Change Password (brian -> brian123)"
    Write-Host " 10. Temp User: Delete (brian)"
    Write-Host " 11. Change Base URL (for VPS)"
    Write-Host " 12. Cleanup All Data (Reset DB)"
    Write-Host "  0. Exit"
    $choice = Read-Host "`nSelect an option"

    switch ($choice) {
        "1"  { Step1-CreateAdmin }
        "2"  { Step2-CreateWorkers }
        "3"  { Step3-CreateTasks }
        "4"  { Step4-CreateSubCategories }
        "5"  { Step5-CreateReportLinks }
        "6"  { Step6-SwaggerDemo }
        "7"  { Step9-CreateTempUser }
        "8"  { Step10-RenameTempUser }
        "9"  { Step11-ChangeTempPassword }
        "10" { Step12-DeleteTempUser }
        "11" {
            $newUrl = Read-Host "Enter new Base URL (e.g. http://1.2.3.4/api)"
            if ($newUrl) { $BaseUrl = $newUrl.TrimEnd('/') }
        }
        "12" { Step8-CleanupAll }
        "0"  { exit }
        default { Write-Host "Invalid option." -ForegroundColor Red }
    }
}
