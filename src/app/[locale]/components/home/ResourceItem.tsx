'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useUpdateResourceMutation, useDeleteResourceMutation } from '@/generated/graphql'
import { theme } from '@/styles'

interface ResourceItemProps {
  id: string
  title: string
  description: string
  onUpdate?: () => void
}

export function ResourceItem({
  id,
  title: initialTitle,
  description: initialDescription,
  onUpdate,
}: ResourceItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState(initialTitle)
  const [description, setDescription] = useState(initialDescription)

  const [updateResource, { loading: updateLoading }] = useUpdateResourceMutation()
  const [deleteResource, { loading: deleteLoading }] = useDeleteResourceMutation()

  const handleUpdate = async () => {
    await updateResource({
      variables: {
        id,
        title,
        description,
      },
    })

    setIsEditing(false)
    if (onUpdate) {
      onUpdate()
    }
  }

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this resource?')) {
      const result = await deleteResource({
        variables: {
          id,
        },
      })

      if (result.data?.deleteResource.id) {
        if (onUpdate) {
          onUpdate()
        }
      } else {
        alert('Failed to delete resource')
      }
    }
  }

  const handleCancel = () => {
    setTitle(initialTitle)
    setDescription(initialDescription)
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <li
        style={{
          marginBottom: theme.spacing[3],
          padding: theme.spacing[3],
          backgroundColor: theme.color.white,
          borderRadius: '4px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        }}
      >
        <Input
          name="title"
          label="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <Input
          name="description"
          label="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <div style={{ display: 'flex', gap: '8px', marginTop: theme.spacing[2] }}>
          <Button
            onClick={handleUpdate}
            loading={updateLoading}
            style={{ backgroundColor: theme.color.blue600 }}
          >
            Save
          </Button>
          <Button onClick={handleCancel} style={{ backgroundColor: theme.color.dark300 }}>
            Cancel
          </Button>
        </div>
      </li>
    )
  }

  return (
    <li
      style={{
        marginBottom: theme.spacing[3],
        padding: theme.spacing[3],
        backgroundColor: theme.color.white,
        borderRadius: '4px',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <div>
        <strong>{title}</strong>: {description}
      </div>
      <div style={{ display: 'flex', gap: '8px' }}>
        <Button
          onClick={() => setIsEditing(true)}
          style={{
            backgroundColor: theme.color.blue400,
            padding: `${theme.spacing[1]}px ${theme.spacing[2]}px`,
            fontSize: '0.9rem',
          }}
        >
          Edit
        </Button>
        <Button
          onClick={handleDelete}
          loading={deleteLoading}
          style={{
            backgroundColor: theme.color.red400,
            padding: `${theme.spacing[1]}px ${theme.spacing[2]}px`,
            fontSize: '0.9rem',
          }}
        >
          Delete
        </Button>
      </div>
    </li>
  )
}
