import React from 'react';
import { Mail, Phone, Clock } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import ContactForm from './contact-form';

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight mb-4">ติดต่อเรา</h1>
          <p className="text-muted-foreground text-lg">
            มีคำถามหรือต้องการความช่วยเหลือ? ส่งข้อความหาคุณได้เลย
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.6fr] gap-8 md:gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium">Email</p>
                  <p className="text-muted-foreground">contact@example.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium">เบอร์โทรศัพท์</p>
                  <p className="text-muted-foreground">02-xxx-xxxx</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium">เวลาทำการ</p>
                  <p className="text-muted-foreground">จันทร์ - ศุกร์: 09:00 - 18:00</p>
                </div>
              </div>
            </div>
            
            <Separator />
            
            <p className="text-muted-foreground text-sm">
              เราจะพยายามตอบกลับข้อความของคุณให้เร็วที่สุด 
              โดยปกติจะใช้เวลาภายใน 24-48 ชั่วโมง ในวันทำการ
            </p>
          </div>

          {/* Contact Form */}
          <div className="bg-card p-6 rounded-xl border shadow-sm">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
