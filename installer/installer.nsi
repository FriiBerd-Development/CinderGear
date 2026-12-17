Unicode true
!include "MUI2.nsh"
!include "nsDialogs.nsh"
!include "LogicLib.nsh"
!include "FileFunc.nsh"

Name "CinderGear"
OutFile "CinderGear-Setup.exe"
RequestExecutionLevel user
SetCompressor /SOLID lzma
InstallDir "$LOCALAPPDATA\Programs\CinderGear"
!define UNKEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\CinderGear"

VIProductVersion "10.0.0.0"
VIAddVersionKey "ProductName" "CinderGear"
VIAddVersionKey "ProductVersion" "10.0.0"
VIAddVersionKey "FileVersion" "10.0.0.0"
VIAddVersionKey "FileDescription" "CinderGear Setup"
VIAddVersionKey "CompanyName" "FriiBerd-Development"
VIAddVersionKey "LegalCopyright" "FriiBerd-Development, GPL-3.0"

Var SavePath
Var AllUsers
Var Elevated
Var RadioMe
Var RadioAll
Var Status

!define MUI_WELCOMEPAGE_TITLE "Thank you for downloading CinderGear!"
!define MUI_WELCOMEPAGE_TEXT "Press Next to set up the game, or Cancel to leave."
!define MUI_ICON "icon.ico"
!define MUI_UNICON "icon.ico"
!insertmacro MUI_PAGE_WELCOME
Page custom ImportPage
Page custom ScopePage ScopeLeave
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_LANGUAGE "English"

Function .onInit
  StrCpy $AllUsers 0
  StrCpy $Elevated 0
  ${GetParameters} $0
  ClearErrors
  ${GetOptions} $0 "/ALLUSERS" $1
  ${IfNot} ${Errors}
    UserInfo::GetAccountType
    Pop $2
    ${If} $2 != "Admin"
      SetErrorLevel 5
      Abort
    ${EndIf}
    StrCpy $AllUsers 1
    StrCpy $Elevated 1
    StrCpy $INSTDIR "$PROGRAMFILES64\CinderGear"
  ${EndIf}
FunctionEnd

Function ImportPage
  !insertmacro MUI_HEADER_TEXT "Import your save" "Bring your progress over from the web version (optional)."
  nsDialogs::Create 1018
  Pop $0
  ${NSD_CreateLabel} 0 0 100% 36u "If you played CinderGear in your browser, import your .cindergear file. Press ? for a step-by-step guide. New player? Press Skip."
  Pop $0
  ${NSD_CreateButton} 0 46u 80u 18u "Import"
  Pop $0
  ${NSD_OnClick} $0 DoImport
  ${NSD_CreateButton} 86u 46u 20u 18u "?"
  Pop $0
  ${NSD_OnClick} $0 ShowGuide
  ${NSD_CreateLabel} 0 76u 100% 30u ""
  Pop $Status
  GetDlgItem $0 $HWNDPARENT 1
  ${If} $SavePath == ""
    SendMessage $0 ${WM_SETTEXT} 0 "STR:Skip"
  ${Else}
    ${NSD_SetText} $Status "Selected: $SavePath"
  ${EndIf}
  nsDialogs::Show
FunctionEnd

Function ShowGuide
  MessageBox MB_OK|MB_ICONINFORMATION "How to get your save from the web version:$\r$\n$\r$\n1. Open friiberd-development.github.io/CinderGear in the browser you play in.$\r$\n2. On the title screen, press Save.$\r$\n3. Press 'Download .cindergear file'.$\r$\n4. Come back here and press Import.$\r$\n5. Pick the file (usually in Downloads, named cindergear-DATE.cindergear).$\r$\n$\r$\nThe game will keep saving your progress into that file."
FunctionEnd

Function DoImport
  ReadRegStr $1 HKCU "Software\Microsoft\Windows\CurrentVersion\Explorer\User Shell Folders" "{374DE290-123F-4565-9164-39C4925E467B}"
  ExpandEnvStrings $1 $1
  ${If} $1 == ""
    StrCpy $1 "$PROFILE\Downloads"
  ${EndIf}
  nsDialogs::SelectFileDialog open "$1\*.cindergear" "CinderGear save (*.cindergear)|*.cindergear"
  Pop $0
  ${If} $0 != ""
  ${AndIf} ${FileExists} "$0"
    StrCpy $SavePath $0
    SendMessage $HWNDPARENT ${WM_COMMAND} 1 0
  ${EndIf}
FunctionEnd

Function ScopePage
  !insertmacro MUI_HEADER_TEXT "Who is it for?" "Choose how to install CinderGear."
  nsDialogs::Create 1018
  Pop $0
  ${NSD_CreateRadioButton} 0 0 100% 14u "Just me (recommended, no admin needed)"
  Pop $RadioMe
  ${NSD_CreateRadioButton} 0 20u 100% 14u "All users of this computer (Windows will ask for admin)"
  Pop $RadioAll
  ${If} $AllUsers == 1
    ${NSD_Check} $RadioAll
  ${Else}
    ${NSD_Check} $RadioMe
  ${EndIf}
  GetDlgItem $0 $HWNDPARENT 1
  SendMessage $0 ${WM_SETTEXT} 0 "STR:Install"
  nsDialogs::Show
FunctionEnd

Function ScopeLeave
  ${NSD_GetState} $RadioAll $0
  ${If} $0 == ${BST_CHECKED}
    StrCpy $AllUsers 1
  ${Else}
    StrCpy $AllUsers 0
  ${EndIf}
FunctionEnd

Section
  SetRegView 64
  ${If} $AllUsers == 1
  ${AndIf} $Elevated == 0
    ; Only the copy step runs as admin. This window stays as the normal user.
    StrCpy $INSTDIR "$PROGRAMFILES64\CinderGear"
    ClearErrors
    ExecShellWait "runas" "$EXEPATH" "/S /ALLUSERS"
    ${If} ${Errors}
    ${OrIfNot} ${FileExists} "$INSTDIR\CinderGear.exe"
      MessageBox MB_OK|MB_ICONEXCLAMATION "Admin approval was not given, so nothing was installed for all users. Run setup again and choose 'Just me'." /SD IDOK
      Abort
    ${EndIf}
  ${Else}
    SetOutPath "$INSTDIR"
    File /r "dist\win-unpacked\*.*"
    WriteUninstaller "$INSTDIR\Uninstall.exe"
    ${If} $AllUsers == 1
      SetShellVarContext all
      FileOpen $0 "$INSTDIR\allusers.flag" w
      FileClose $0
      WriteRegStr HKLM "${UNKEY}" "DisplayName" "CinderGear"
      WriteRegStr HKLM "${UNKEY}" "UninstallString" '"$INSTDIR\Uninstall.exe"'
      WriteRegStr HKLM "${UNKEY}" "DisplayIcon" "$INSTDIR\CinderGear.exe"
    ${Else}
      WriteRegStr HKCU "${UNKEY}" "DisplayName" "CinderGear"
      WriteRegStr HKCU "${UNKEY}" "UninstallString" '"$INSTDIR\Uninstall.exe"'
      WriteRegStr HKCU "${UNKEY}" "DisplayIcon" "$INSTDIR\CinderGear.exe"
    ${EndIf}
    CreateShortcut "$SMPROGRAMS\CinderGear.lnk" "$INSTDIR\CinderGear.exe"
    CreateShortcut "$DESKTOP\CinderGear.lnk" "$INSTDIR\CinderGear.exe"
  ${EndIf}

  ; Remember the imported save for the person running setup.
  ${If} $Elevated == 0
  ${AndIf} $SavePath != ""
    SetShellVarContext current
    CreateDirectory "$APPDATA\CinderGear"
    FileOpen $0 "$APPDATA\CinderGear\save-path.txt" w
    FileWriteUTF16LE /BOM $0 "$SavePath"
    FileClose $0
  ${EndIf}
  SetAutoClose true
SectionEnd

Function .onInstSuccess
  ${IfNot} ${Silent}
    SetOutPath "$INSTDIR"
    Exec '"$INSTDIR\CinderGear.exe"'
  ${EndIf}
FunctionEnd

Function un.onInit
  SetRegView 64
  ${If} ${FileExists} "$INSTDIR\allusers.flag"
    UserInfo::GetAccountType
    Pop $0
    ${If} $0 != "Admin"
      ExecShell "runas" "$INSTDIR\Uninstall.exe"
      Quit
    ${EndIf}
  ${EndIf}
  MessageBox MB_YESNO|MB_ICONQUESTION "Uninstall CinderGear? Your save files are kept." /SD IDYES IDYES +2
  Abort
FunctionEnd

Section "Uninstall"
  ${If} ${FileExists} "$INSTDIR\allusers.flag"
    SetShellVarContext all
    DeleteRegKey HKLM "${UNKEY}"
  ${Else}
    DeleteRegKey HKCU "${UNKEY}"
  ${EndIf}
  Delete "$SMPROGRAMS\CinderGear.lnk"
  Delete "$DESKTOP\CinderGear.lnk"
  ${If} ${FileExists} "$INSTDIR\CinderGear.exe"
    RMDir /r "$INSTDIR"
  ${EndIf}
SectionEnd
