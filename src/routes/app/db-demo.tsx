import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ArrowLeft, Trash2, Plus, Database } from 'lucide-react'
import { useNotes, useCreateNote, useDeleteNote } from '@/services/database'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Spinner } from '@/components/ui/spinner'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { toast } from 'sonner'

export const Route = createFileRoute('/app/db-demo')({
  component: DbDemoPage,
})

function DbDemoPage() {
  const { t } = useTranslation()
  const [title, setTitle] = useState('')
  const [deleteTarget, setDeleteTarget] = useState<number | null>(null)
  const { data: notes = [], isLoading, error } = useNotes()
  const createNote = useCreateNote()
  const deleteNote = useDeleteNote()

  async function handleCreate() {
    const trimmed = title.trim()
    if (!trimmed) return
    try {
      await createNote.mutateAsync({ title: trimmed, content: '' })
      setTitle('')
      toast.success(t('dbDemo.created'))
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.error.unexpected'))
    }
  }

  async function handleDelete() {
    if (deleteTarget === null) return
    try {
      await deleteNote.mutateAsync(deleteTarget)
      setDeleteTarget(null)
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.error.unexpected'))
      setDeleteTarget(null)
    }
  }

  return (
    <div className="flex flex-col gap-4 p-6 max-w-lg">
      <Link
        to="/app/dashboard"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors w-fit"
      >
        <ArrowLeft className="size-4" />
        {t('common.backToDashboard')}
      </Link>
      <h1 className="text-2xl font-semibold">{t('dbDemo.title')}</h1>

      <div className="flex gap-2">
        <Input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder={t('dbDemo.placeholder')}
          maxLength={200}
          onKeyDown={e => {
            if (e.key === 'Enter' && !e.ctrlKey && !e.metaKey) {
              e.preventDefault()
              handleCreate()
            }
          }}
        />
        <Button
          onClick={handleCreate}
          disabled={createNote.isPending || !title.trim()}
        >
          <Plus className="size-4" />
        </Button>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Spinner />
        </div>
      ) : error ? (
        <div className="flex flex-col items-center gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-6 text-center">
          <p className="text-sm text-destructive">
            {error instanceof Error
              ? error.message
              : t('common.error.unexpected')}
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.location.reload()}
          >
            {t('common.error.retry')}
          </Button>
        </div>
      ) : notes.length === 0 ? (
        <Empty>
          <EmptyMedia variant="icon">
            <Database className="size-6" />
          </EmptyMedia>
          <EmptyHeader>
            <EmptyTitle>{t('dbDemo.empty')}</EmptyTitle>
            <EmptyDescription>{t('dbDemo.placeholder')}</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <>
          <ul className="space-y-2">
            {notes.map(note => (
              <li
                key={note.id}
                className="flex items-center justify-between rounded-md border px-3 py-2"
              >
                <span className="text-sm truncate">{note.title}</span>
                <AlertDialog
                  open={deleteTarget === note.id}
                  onOpenChange={open => {
                    if (!open) setDeleteTarget(null)
                  }}
                >
                  <AlertDialogTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setDeleteTarget(note.id)}
                      disabled={deleteNote.isPending}
                      aria-label={`${t('common.delete')} ${note.title}`}
                    >
                      <Trash2 className="size-4 text-destructive" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>
                        {t('common.deleteConfirmation')}
                      </AlertDialogTitle>
                      <AlertDialogDescription>
                        {note.title}
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>
                        {t('common.cancel')}
                      </AlertDialogCancel>
                      <AlertDialogAction
                        onClick={handleDelete}
                        className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                      >
                        {t('common.delete')}
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </li>
            ))}
          </ul>

          <p className="text-xs text-muted-foreground">
            {t('dbDemo.count', { count: notes.length })}
          </p>
        </>
      )}
    </div>
  )
}
