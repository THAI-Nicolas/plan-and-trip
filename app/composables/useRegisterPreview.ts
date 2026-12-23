// Prénom et couleur en cours de choix, partagés entre le formulaire d'inscription et son aperçu
export function useRegisterPreview() {
  const displayName = useState('register-name', () => '')
  const color = useState<UserColor>('register-color', pickRandomColor)

  return { displayName, color }
}
