export function useRegisterPreview() {
  const displayName = useState('register-name', () => '')
  const color = useState<UserColor>('register-color', pickRandomColor)

  return { displayName, color }
}
