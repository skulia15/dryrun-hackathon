'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
// import { Textarea } from '@/components/ui/Textarea'
import { useTranslation } from 'react-i18next'
import { useSession } from 'next-auth/react'
import Link from 'next/link'

import { useGetResourcesQuery, useAddResourceMutation } from '@/generated/graphql'
import { ResourceItem } from './ResourceItem'

export default function HomeContent() {
  const { data, loading, error, refetch } = useGetResourcesQuery()
  const [addResource, { loading: adding }] = useAddResourceMutation()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  // const [longText, setlongText] = useState('')
  const { t, i18n } = useTranslation('common')
  const { data: session } = useSession()

  const currentLocale = i18n.language

  useEffect(() => {
    if (session) {
      console.log('Session token:', session.accessToken)
      console.log('Full session data:', session)
    }
  }, [session])

  const handleAdd = async () => {
    if (!title || !description) return
    await addResource({
      variables: { title, description },
    })
    setTitle('')
    setDescription('')
    refetch()
  }

  if (loading) return <p>Loading...</p>
  if (error) return <p>Error: {error.message}</p>

  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1>{t('welcome')}</h1>
          <h2>{t('resources')}</h2>
        </div>

        {session && (
          <Link href={`/${currentLocale}/profile`}>
            <Button>View Profile</Button>
          </Link>
        )}
      </div>

      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {data?.resources?.map((res) => (
          <ResourceItem
            key={res.id}
            id={res.id}
            title={res.title}
            description={res.description || ''}
            onUpdate={() => refetch()}
          />
        ))}
      </ul>

      <div
        style={{
          marginTop: '2rem',
          padding: '20px',
          backgroundColor: 'white',
          borderRadius: '8px',
        }}
      >
        <h3 style={{ marginBottom: '16px' }}>Add New Resource</h3>
        <Input
          name="title"
          label={t('title')}
          placeholder="Enter resource title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          copyable
          required
        />
        <Input
          name="description"
          label={t('description')}
          placeholder="Enter resource description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <Button onClick={handleAdd} loading={adding} style={{ marginTop: '16px' }}>
          {t('submit')}
        </Button>

        {/* <div style={{ marginTop: '24px' }}>
          <Textarea
            name="longDescription"
            label={t('detailedDescription')}
            placeholder={t('textareaPlaceholder')}
            value={longText}
            onChange={(e) => setlongText(e.target.value)}
            autoExpand
            helperText={t('tellUsMore')}
          />
        </div> */}
      </div>
    </>
  )
}
