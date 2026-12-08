// Public web settings only. Firebase client configuration is not a secret. Set TIS_WORKSPACE_DOMAIN
// to the exact approved Workspace domain, without an @. The backend enforces it independently.
window.TIS_SETTINGS = {
  approvedWorkspaceDomain: "REPLACE_WITH_TIS_GOOGLE_WORKSPACE_DOMAIN",
  schoolAccountHelp: "Ask your teacher or school office how to identify your TIS Google account.",
  wifiInstructionsUrl: "",
  wifiInstructionsLabel: "TIS device and Wi-Fi instructions",
  signInHelp: "Ask your teacher or school IT support in person.",
  printer: { setupUrl:"", names:"", locations:"", collection:"" },
  manageBac: { applicable:"Ask your teacher whether this applies to your grade or programme.", signIn:"Ask your teacher for TIS-approved sign-in instructions.", navigation:"Use the course area shown by TIS; ask your teacher if it looks different." },
  powerSchool: { portal:"Ask your teacher or school office for approved portal instructions.", scheduleConfirmed:false, schedule:"Ask the school office where to find your schedule.", attendanceConfirmed:false, attendance:"Ask the school office how to view attendance.", gradesConfirmed:false, grades:"Ask your teacher which grades are available." },
  ai: { guidelinesUrl:"", flintUrl:"", geminiUrl:"" },
  help: { it:"Ask your teacher where and when to find school IT support.", office:"Ask your teacher where the school office is.", inPerson:"If you cannot sign in, tell a teacher or trusted staff member in person." }
};
