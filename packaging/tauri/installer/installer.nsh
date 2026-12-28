; The look of the Windows installer: one picture on every page, one button, no technical questions.
; Tauri includes this file right after MUI2.nsh, so the page macros below replace the ones from MUI2.
; Pictures come from scripts/installer-art.mjs.
!define FOLIO_ART "${__FILEDIR__}"
!define MUI_HEADERIMAGE_RIGHT
SetFont "Segoe UI" 9
ShowInstDetails nevershow
ShowUninstDetails nevershow

LangString folioTitle 1033 "Install Folio Campus"
LangString folioText 1033 "Posts, events, study materials and chats in one app for students."
LangString folioNote 1033 "Installs for your account only. No administrator rights needed."
LangString folioWait 1033 "Installing…"
LangString folioDone 1033 "All set"
LangString folioDoneText 1033 "Folio Campus is installed."
LangString folioRun 1033 "Open Folio Campus"
LangString folioDesktop 1033 "Add a desktop shortcut"
LangString folioClose 1033 "Done"

LangString folioTitle 1029 "Instalace Folio Campus"
LangString folioText 1029 "Příspěvky, akce, studijní materiály a chaty v jedné aplikaci pro studenty."
LangString folioNote 1029 "Instaluje se jen pro váš účet. Práva správce nejsou potřeba."
LangString folioWait 1029 "Instaluje se…"
LangString folioDone 1029 "Hotovo"
LangString folioDoneText 1029 "Folio Campus je nainstalován."
LangString folioRun 1029 "Otevřít Folio Campus"
LangString folioDesktop 1029 "Přidat zástupce na plochu"
LangString folioClose 1029 "Dokončit"

LangString folioTitle 1049 "Установка Folio Campus"
LangString folioText 1049 "Посты, события, материалы и чаты в одном приложении для студентов."
LangString folioNote 1049 "Ставится только для вас. Права администратора не нужны."
LangString folioWait 1049 "Устанавливаем…"
LangString folioDone 1049 "Готово"
LangString folioDoneText 1049 "Folio Campus установлен."
LangString folioRun 1049 "Открыть Folio Campus"
LangString folioDesktop 1049 "Добавить ярлык на рабочий стол"
LangString folioClose 1049 "Готово"

LangString folioTitle 1058 "Встановлення Folio Campus"
LangString folioText 1058 "Дописи, події, матеріали й чати в одному застосунку для студентів."
LangString folioNote 1058 "Встановлюється лише для вас. Права адміністратора не потрібні."
LangString folioWait 1058 "Встановлюємо…"
LangString folioDone 1058 "Готово"
LangString folioDoneText 1058 "Folio Campus встановлено."
LangString folioRun 1058 "Відкрити Folio Campus"
LangString folioDesktop 1058 "Додати ярлик на робочий стіл"
LangString folioClose 1058 "Готово"

LangString folioTitle 1051 "Inštalácia Folio Campus"
LangString folioText 1051 "Príspevky, akcie, študijné materiály a čety v jednej aplikácii pre študentov."
LangString folioNote 1051 "Inštaluje sa len pre váš účet. Práva správcu nie sú potrebné."
LangString folioWait 1051 "Inštaluje sa…"
LangString folioDone 1051 "Hotovo"
LangString folioDoneText 1051 "Folio Campus je nainštalovaný."
LangString folioRun 1051 "Otvoriť Folio Campus"
LangString folioDesktop 1051 "Pridať odkaz na plochu"
LangString folioClose 1051 "Dokončiť"

LangString folioTitle 1031 "Folio Campus installieren"
LangString folioText 1031 "Beiträge, Events, Lernmaterial und Chats in einer App für Studierende."
LangString folioNote 1031 "Nur für dein Konto. Administratorrechte sind nicht nötig."
LangString folioWait 1031 "Wird installiert…"
LangString folioDone 1031 "Fertig"
LangString folioDoneText 1031 "Folio Campus ist installiert."
LangString folioRun 1031 "Folio Campus öffnen"
LangString folioDesktop 1031 "Desktopverknüpfung hinzufügen"
LangString folioClose 1031 "Fertig"

LangString folioTitle 1034 "Instalar Folio Campus"
LangString folioText 1034 "Publicaciones, eventos, material de estudio y chats en una sola aplicación."
LangString folioNote 1034 "Se instala solo para tu cuenta. Sin permisos de administrador."
LangString folioWait 1034 "Instalando…"
LangString folioDone 1034 "Listo"
LangString folioDoneText 1034 "Folio Campus está instalado."
LangString folioRun 1034 "Abrir Folio Campus"
LangString folioDesktop 1034 "Añadir acceso directo al escritorio"
LangString folioClose 1034 "Listo"

LangString folioTitle 1036 "Installer Folio Campus"
LangString folioText 1036 "Publications, événements, cours et discussions dans une seule appli."
LangString folioNote 1036 "Installé pour ton compte uniquement. Sans droits d’administrateur."
LangString folioWait 1036 "Installation…"
LangString folioDone 1036 "C’est prêt"
LangString folioDoneText 1036 "Folio Campus est installé."
LangString folioRun 1036 "Ouvrir Folio Campus"
LangString folioDesktop 1036 "Ajouter un raccourci sur le bureau"
LangString folioClose 1036 "Terminer"

LangString folioTitle 1045 "Instalacja Folio Campus"
LangString folioText 1045 "Posty, wydarzenia, materiały do nauki i czaty w jednej aplikacji dla studentów."
LangString folioNote 1045 "Tylko dla twojego konta. Bez uprawnień administratora."
LangString folioWait 1045 "Instalowanie…"
LangString folioDone 1045 "Gotowe"
LangString folioDoneText 1045 "Folio Campus jest zainstalowany."
LangString folioRun 1045 "Otwórz Folio Campus"
LangString folioDesktop 1045 "Dodaj skrót na pulpicie"
LangString folioClose 1045 "Gotowe"

LangString folioTitle 2052 "安装 Folio Campus"
LangString folioText 2052 "帖子、活动、学习资料和聊天，尽在一个学生应用。"
LangString folioNote 2052 "仅为你的账户安装，无需管理员权限。"
LangString folioWait 2052 "正在安装…"
LangString folioDone 2052 "完成"
LangString folioDoneText 2052 "Folio Campus 已安装。"
LangString folioRun 2052 "打开 Folio Campus"
LangString folioDesktop 2052 "添加桌面快捷方式"
LangString folioClose 2052 "完成"

Var FolioPicture
Var FolioBitmap
Var FolioFile
Var FolioTitle
Var FolioLabel
Var FolioTitleFont
Var FolioQuiet
Var FolioHold

; Picks the picture drawn for this screen scale. WIDTH: the page width in pixels.
!macro FOLIO_PICTURE WIDTH
  InitPluginsDir
  ${If} ${WIDTH} > 1010
    File "/oname=$PLUGINSDIR\top.bmp" "${FOLIO_ART}\top-200.bmp"
  ${ElseIf} ${WIDTH} > 725
    File "/oname=$PLUGINSDIR\top.bmp" "${FOLIO_ART}\top-150.bmp"
  ${Else}
    File "/oname=$PLUGINSDIR\top.bmp" "${FOLIO_ART}\top-100.bmp"
  ${EndIf}
  StrCpy $FolioFile "$PLUGINSDIR\top.bmp"
  CreateFont $FolioTitleFont "Segoe UI Semibold" 15 400
!macroend

; White page with the picture on top and a title under it.
!macro FOLIO_PAGE DIALOG TITLE TEXT
  nsDialogs::Create 1044
  Pop ${DIALOG}
  SetCtlColors ${DIALOG} "" "FFFFFF"
  ${NSD_CreateBitmap} 0 0 100% 107u ""
  Pop $FolioPicture
  System::Call '*(i,i,i,i)p.R1'
  System::Call 'user32::GetClientRect(p$FolioPicture,pR1)'
  System::Call '*$R1(i,i,i.R2,i)'
  System::Free $R1
  !insertmacro FOLIO_PICTURE $R2
  ${NSD_SetStretchedBitmap} $FolioPicture $FolioFile $FolioBitmap
  ${NSD_CreateLabel} 10u 114u -20u 17u "${TITLE}"
  Pop $FolioTitle
  ${NSD_AddStyle} $FolioTitle ${SS_CENTER}
  SendMessage $FolioTitle ${WM_SETFONT} $FolioTitleFont 0
  SetCtlColors $FolioTitle "003657" "FFFFFF"
  ${NSD_CreateLabel} 10u 134u -20u 11u "${TEXT}"
  Pop $FolioLabel
  ${NSD_AddStyle} $FolioLabel ${SS_CENTER}
  SetCtlColors $FolioLabel "1B1F24" "FFFFFF"
!macroend

; Keeps the last picture on the screen until the next page is drawn, so no empty grey window flashes
; between the pages. FOLIO_SHOW ends it.
!macro FOLIO_HOLD
  StrCpy $FolioHold 1
  LockWindow on
!macroend
!macro FOLIO_SHOW DIALOG
  ShowWindow ${DIALOG} ${SW_SHOW}
  Call muiPageLoadFullWindow
  StrCpy $FolioHold ""
  System::Call 'user32::RedrawWindow(p$HWNDPARENT,p0,p0,i0x185)'
!macroend

; First page: what it is and the Install button.
!macroundef MUI_FUNCTION_WELCOMEPAGE
!macro MUI_FUNCTION_WELCOMEPAGE PRE LEAVE
  Function "${PRE}"
    !insertmacro MUI_PAGE_FUNCTION_CUSTOM PRE
    !insertmacro FOLIO_PAGE $mui.WelcomePage "$(folioTitle)" "$(folioText)"
    ${NSD_CreateLabel} 10u 150u -20u 11u "$(folioNote)"
    Pop $FolioLabel
    ${NSD_AddStyle} $FolioLabel ${SS_CENTER}
    SetCtlColors $FolioLabel "5F6670" "FFFFFF"
    GetDlgItem $R1 $HWNDPARENT 1
    SendMessage $R1 ${WM_SETTEXT} 0 "STR:$(^InstallBtn)"
    !insertmacro FOLIO_SHOW $mui.WelcomePage
    nsDialogs::Show
    ${If} $FolioHold != 1
      Call muiPageUnloadFullWindow
    ${EndIf}
    ${NSD_FreeImage} $FolioBitmap
  FunctionEnd

  ; An older or the same version is simply replaced, as an automatic update does it.
  ; Only a newer installed version still gets the question from Tauri.
  Function "${LEAVE}"
    ReadRegStr $R1 SHCTX "${UNINSTKEY}" "DisplayVersion"
    ${If} $R1 != ""
    ${AndIf} $UpdateMode != 1
      nsis_tauri_utils::SemverCompare "${VERSION}" $R1
      Pop $R2
      ${If} $R2 >= 0
        StrCpy $FolioQuiet 1
        StrCpy $PassiveMode 1
        StrCpy $UpdateMode 1
        !insertmacro FOLIO_HOLD
      ${EndIf}
    ${ElseIf} $R1 == ""
      !insertmacro FOLIO_HOLD
    ${EndIf}
  FunctionEnd
!macroend

; The folder question is left out (/D=path still works). In its place the flags set above are cleared.
!macroundef MUI_PAGE_DIRECTORY
!macro MUI_PAGE_DIRECTORY
  !undef MUI_PAGE_CUSTOMFUNCTION_PRE
  Page custom FolioAfterQuestion
  Function FolioAfterQuestion
    ${If} $FolioQuiet = 1
      StrCpy $FolioQuiet ""
      StrCpy $PassiveMode ""
      StrCpy $UpdateMode ""
    ${EndIf}
  FunctionEnd
!macroend

; Progress page: the same picture and one line of progress.
!macroundef MUI_PAGE_INSTFILES
!macro MUI_PAGE_INSTFILES
  !insertmacro MUI_PAGE_INIT
  !define MUI_PAGE_CUSTOMFUNCTION_SHOW FolioProgress
  !define MUI_PAGE_CUSTOMFUNCTION_LEAVE FolioProgressEnd
  !insertmacro MUI_PAGEDECLARATION_INSTFILES

  Function FolioProgress
    ; Room for a full page: R2 x R3 at R4, R5.
    GetDlgItem $R0 $HWNDPARENT 1044
    System::Call '*(i,i,i,i)p.R1'
    System::Call 'user32::GetClientRect(pR0,pR1)'
    System::Call '*$R1(i,i,i.R2,i.R3)'
    System::Call 'user32::MapWindowPoints(pR0,p$HWNDPARENT,pR1,i1)'
    System::Call '*$R1(i.R4,i.R5,i,i)'
    System::Free $R1
    System::Call 'user32::SetWindowPos(p$mui.InstFilesPage,p0,iR4,iR5,iR2,iR3,i0x14)'
    SetCtlColors $mui.InstFilesPage "" "FFFFFF"

    !insertmacro FOLIO_PICTURE $R2
    IntOp $R4 $R3 * 107
    IntOp $R4 $R4 / 193
    System::Call 'user32::CreateWindowEx(i0,t"STATIC",t"",i0x5000000E,i0,i0,iR2,iR4,p$mui.InstFilesPage,p0,p0,p0)p.s'
    Pop $FolioPicture
    System::Call 'user32::LoadImage(p0,t"$FolioFile",i0,iR2,iR4,i0x10)p.s'
    Pop $FolioBitmap
    SendMessage $FolioPicture 0x172 0 $FolioBitmap

    IntOp $R4 $R3 * 114
    IntOp $R4 $R4 / 193
    IntOp $R5 $R3 * 17
    IntOp $R5 $R5 / 193
    System::Call 'user32::CreateWindowEx(i0,t"STATIC",t"$(folioWait)",i0x50000001,i0,iR4,iR2,iR5,p$mui.InstFilesPage,p0,p0,p0)p.s'
    Pop $FolioTitle
    SendMessage $FolioTitle ${WM_SETFONT} $FolioTitleFont 0
    SetCtlColors $FolioTitle "003657" "FFFFFF"

    IntOp $R0 $R2 / 5
    IntOp $R1 $R2 * 3
    IntOp $R1 $R1 / 5
    IntOp $R4 $R3 * 141
    IntOp $R4 $R4 / 193
    IntOp $R5 $R3 * 6
    IntOp $R5 $R5 / 193
    System::Call 'user32::SetWindowPos(p$mui.InstFilesPage.ProgressBar,p0,iR0,iR4,iR1,iR5,i0x14)'
    IntOp $R4 $R3 * 154
    IntOp $R4 $R4 / 193
    IntOp $R5 $R3 * 11
    IntOp $R5 $R5 / 193
    System::Call 'user32::SetWindowPos(p$mui.InstFilesPage.Text,p0,iR0,iR4,iR1,iR5,i0x14)'
    SetCtlColors $mui.InstFilesPage.Text "5F6670" "FFFFFF"
    ShowWindow $mui.InstFilesPage.Log ${SW_HIDE}
    ShowWindow $mui.InstFilesPage.ShowLogButton ${SW_HIDE}
    GetDlgItem $R0 $HWNDPARENT 3
    ShowWindow $R0 ${SW_HIDE}
    !insertmacro FOLIO_SHOW $mui.InstFilesPage
  FunctionEnd

  Function FolioProgressEnd
    !insertmacro FOLIO_HOLD
    ${NSD_FreeImage} $FolioBitmap
  FunctionEnd
!macroend

; Go to the last page without one more click.
!macro NSIS_HOOK_PREFINISHPAGE
  !undef MUI_FINISHPAGE_NOAUTOCLOSE
!macroend

!macroundef MUI_FUNCTION_FINISHPAGE
!macro MUI_FUNCTION_FINISHPAGE PRE LEAVE LINK
  Function "${PRE}"
    !insertmacro MUI_PAGE_FUNCTION_CUSTOM PRE
    !insertmacro FOLIO_PAGE $mui.FinishPage "$(folioDone)" "$(folioDoneText)"
    ${NSD_CreateCheckbox} 100u 153u 150u 11u "$(folioRun)"
    Pop $mui.FinishPage.Run
    SetCtlColors $mui.FinishPage.Run "1B1F24" "FFFFFF"
    ${NSD_Check} $mui.FinishPage.Run
    ${NSD_CreateCheckbox} 100u 168u 150u 11u "$(folioDesktop)"
    Pop $mui.FinishPage.ShowReadme
    SetCtlColors $mui.FinishPage.ShowReadme "1B1F24" "FFFFFF"
    ${NSD_Check} $mui.FinishPage.ShowReadme
    GetDlgItem $R1 $HWNDPARENT 1
    SendMessage $R1 ${WM_SETTEXT} 0 "STR:$(folioClose)"
    GetDlgItem $R1 $HWNDPARENT 2
    ShowWindow $R1 ${SW_HIDE}
    GetDlgItem $R1 $HWNDPARENT 3
    ShowWindow $R1 ${SW_HIDE}
    !insertmacro FOLIO_SHOW $mui.FinishPage
    nsDialogs::Show
    Call muiPageUnloadFullWindow
    ${NSD_FreeImage} $FolioBitmap
  FunctionEnd

  Function "${LEAVE}"
    ${NSD_GetState} $mui.FinishPage.ShowReadme $R1
    ${If} $R1 = ${BST_CHECKED}
      Call "${MUI_FINISHPAGE_SHOWREADME_FUNCTION}"
    ${EndIf}
    ${NSD_GetState} $mui.FinishPage.Run $R1
    ${If} $R1 = ${BST_CHECKED}
      Call "${MUI_FINISHPAGE_RUN_FUNCTION}"
    ${EndIf}
  FunctionEnd
!macroend
