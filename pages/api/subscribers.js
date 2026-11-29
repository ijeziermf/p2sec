import { Resend } from 'resend'

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const apiKey = process.env.RESEND_API_KEY
  const audienceId = process.env.RESEND_AUDIENCE_ID

  if (!apiKey || !audienceId) {
    return res.status(500).json({
      error: 'Resend API key or audience ID is not configured.',
      total_contacts: null,
      active_subscribers: null,
    })
  }

  const resend = new Resend(apiKey)

  try {
    const contacts = []
    let cursor = undefined

    do {
      const { data: list, error } = await resend.contacts.list({
        audienceId,
        limit: 100,
        after: cursor,
      })

      if (error) {
        throw error
      }

      const page = list?.data || []
      contacts.push(...page)
      cursor = list?.has_more && page.length > 0 ? page[page.length - 1].id : undefined
    } while (cursor)

    const totalContacts = contacts.length
    const activeSubscribers = contacts.filter((c) => !c.unsubscribed).length

    return res.status(200).json({
      total_contacts: totalContacts,
      active_subscribers: activeSubscribers,
      source: 'resend',
      audience_id: audienceId,
      fetched_at: new Date().toISOString(),
    })
  } catch (error) {
    console.error('Subscribers count error:', error)
    return res.status(500).json({
      error: 'Failed to fetch subscriber count.',
      total_contacts: null,
      active_subscribers: null,
    })
  }
}
