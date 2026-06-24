'use client';

import React, { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle } from 'lucide-react';
import { toast } from 'sonner';
import { 
  FieldLabel as FormLabel, 
  FieldError as FormMessage,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { contactSchema, ContactFormValues } from '@/lib/validations/contact';

export default function ContactForm() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [isPending, startTransition] = useTransition();
  
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  async function onSubmit(values: ContactFormValues) {
    startTransition(async () => {
      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values),
        });

        const result = await response.json();

        if (!result.success) {
          throw new Error(result.error);
        }

        toast.success('ส่งข้อความเรียบร้อยแล้ว');
        setIsSuccess(true);
        form.reset();
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง';
        toast.error(errorMessage);
      }
    });
  }

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center text-center gap-4 py-8">
        <CheckCircle className="w-12 h-12 text-green-500" />
        <div className="space-y-2">
          <h3 className="text-xl font-semibold">ส่งข้อความเรียบร้อยแล้ว</h3>
          <p className="text-muted-foreground">เราจะติดต่อกลับหาคุณโดยเร็วที่สุด</p>
        </div>
        <Button variant="outline" onClick={() => setIsSuccess(false)}>
          ส่งข้อความอีกครั้ง
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-6">
        <div className="flex flex-col gap-2">
          <FormLabel>ชื่อ</FormLabel>
          <Input placeholder="กรอกชื่อของคุณ" {...form.register("name")} />
          {form.formState.errors.name && (
            <FormMessage>{form.formState.errors.name.message}</FormMessage>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <FormLabel>Email</FormLabel>
          <Input type="email" placeholder="example@email.com" {...form.register("email")} />
          {form.formState.errors.email && (
            <FormMessage>{form.formState.errors.email.message}</FormMessage>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <FormLabel>ข้อความ</FormLabel>
          <Textarea 
            rows={5} 
            placeholder="พิมพ์ข้อความที่ต้องการ..." 
            {...form.register("message")}
          />
          {form.formState.errors.message && (
            <FormMessage>{form.formState.errors.message.message}</FormMessage>
          )}
        </div>
      </div>
      <Button 
        type="submit" 
        className="w-full" 
        disabled={isPending}
      >
        {isPending ? 'กำลังส่ง...' : 'ส่งข้อความ'}
      </Button>
    </form>
  );
}
