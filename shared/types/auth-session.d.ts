declare module '#auth-utils' {
  interface User {
    id: string
  }

  // Jamais envoyé au navigateur
  interface SecureSessionData {
    sessionVersion: number
  }
}

export {}
