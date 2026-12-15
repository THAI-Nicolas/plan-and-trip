// Vérifie en base la session lue par les pages, comme requireUser le fait pour l'API
export default defineNitroPlugin(() => {
  sessionHooks.hook('fetch', async (_session, event) => {
    await requireUser(event)
  })
})
