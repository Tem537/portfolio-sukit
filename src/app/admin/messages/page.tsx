'use client'

import { useState, useEffect } from 'react'
import { Loader2, Mail, MailOpen, Trash2, Calendar, User } from 'lucide-react'
import { toast } from 'sonner'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Separator } from '@/components/ui/separator'
import { format } from 'date-fns'
import type { ContactMessage } from '@/types/database'

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null)
  const [deleteMessageId, setDeleteMessageId] = useState<string | null>(null)

  async function fetchMessages() {
    const supabase = createClient()
    const { data, error } = await supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      toast.error('Failed to fetch messages')
      return
    }
    setMessages(data || [])
    setIsLoading(false)
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fetch on mount then set state after async response
    fetchMessages()
  }, [])

  async function markAsRead(message: ContactMessage) {
    if (message.is_read) return

    const supabase = createClient()
    const { error } = await supabase
      .from('contact_messages')
      // @ts-expect-error Supabase Update type
      .update({ is_read: true })
      .eq('id', message.id)

    if (error) {
      toast.error('Failed to mark as read')
      return
    }

    setMessages(messages.map(m => 
      m.id === message.id ? { ...m, is_read: true } : m
    ))
  }

  async function handleDelete(id: string) {
    const supabase = createClient()
    const { error } = await supabase
      .from('contact_messages')
      .delete()
      .eq('id', id)

    if (error) {
      toast.error('Failed to delete message')
      return
    }

    toast.success('Message deleted')
    setDeleteMessageId(null)
    setSelectedMessage(null)
    fetchMessages()
  }

  function openMessage(message: ContactMessage) {
    setSelectedMessage(message)
    markAsRead(message)
  }

  const unreadCount = messages.filter(m => !m.is_read).length

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Messages</h1>
          <p className="text-muted-foreground">
            Contact form submissions
            {unreadCount > 0 && (
              <Badge variant="destructive" className="ml-2">
                {unreadCount} unread
              </Badge>
            )}
          </p>
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      ) : messages.length > 0 ? (
        <div className="space-y-4">
          {messages.map((message) => (
            <Card 
              key={message.id} 
              className={`cursor-pointer transition-colors hover:bg-accent/50 ${!message.is_read ? 'border-primary bg-primary/5' : ''}`}
              onClick={() => openMessage(message)}
            >
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    {message.is_read ? (
                      <MailOpen className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <Mail className="h-4 w-4 text-primary" />
                    )}
                    <CardTitle className="text-lg">
                      {message.subject || 'No Subject'}
                    </CardTitle>
                    {!message.is_read && (
                      <Badge variant="default" className="text-xs">New</Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    {format(new Date(message.created_at), 'MMM d, yyyy h:mm a')}
                  </div>
                </div>
                <CardDescription className="flex items-center gap-2 mt-1">
                  <User className="h-3 w-3" />
                  {message.name} ({message.email})
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {message.message}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 border rounded-lg">
          <Mail className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">No messages yet</p>
          <p className="text-sm text-muted-foreground">Contact form submissions will appear here</p>
        </div>
      )}

      {/* Message Detail Dialog */}
      <Dialog open={!!selectedMessage} onOpenChange={() => setSelectedMessage(null)}>
        <DialogContent className="max-w-2xl">
          {selectedMessage && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedMessage.subject || 'No Subject'}</DialogTitle>
                <DialogDescription>
                  From {selectedMessage.name} ({selectedMessage.email})
                </DialogDescription>
              </DialogHeader>
              
              <div className="text-sm text-muted-foreground">
                Received on {format(new Date(selectedMessage.created_at), 'MMMM d, yyyy \'at\' h:mm a')}
              </div>

              <Separator />

              <div className="py-4">
                <p className="whitespace-pre-wrap">{selectedMessage.message}</p>
              </div>

              <DialogFooter className="flex-row justify-between sm:justify-between">
                <Button 
                  variant="destructive" 
                  size="sm"
                  onClick={() => setDeleteMessageId(selectedMessage.id)}
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </Button>
                <Button asChild variant="outline" size="sm">
                  <a href={`mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject || 'Your message'}`}>
                    Reply via Email
                  </a>
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={!!deleteMessageId} onOpenChange={() => setDeleteMessageId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Message</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this message? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteMessageId(null)}>
              Cancel
            </Button>
            <Button 
              variant="destructive" 
              onClick={() => deleteMessageId && handleDelete(deleteMessageId)}
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
